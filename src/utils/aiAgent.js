import axios from 'axios'
import { extractTextFromFile } from './resumeReader'
import { mockInsights, mockOpportunities, mockProfile } from './mockData'

const endpoint = 'https://api.anthropic.com/v1/messages'
const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY

const safeParseJSON = (content, fallback) => {
  try {
    return JSON.parse(content)
  } catch {
    const match = content?.match(/\{[\s\S]*\}|\[[\s\S]*\]/)
    if (match) {
      try { return JSON.parse(match[0]) } catch { return fallback }
    }
    return fallback
  }
}

const requestClaude = async (payload) => {
  if (!apiKey) throw new Error('No API key set')
  const { data } = await axios.post(endpoint, payload, { headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' } })
  return data.content?.find((b) => b.type === 'text')?.text || '{}'
}

export async function parseResume(resumeText) {
  try {
    const text = await requestClaude({ model: 'claude-sonnet-4-20250514', max_tokens: 1500, system: 'You are an expert resume parser. Extract structured information from resumes and return ONLY valid JSON. Never include markdown, backticks, or explanations.', messages: [{ role: 'user', content: `Parse this resume and extract structured data. Return ONLY this JSON structure, nothing else:\n{\n  name: string or null, email: string or null, degree: string, field: string, cgpa: number or null, creditsCompleted: number or null, experience: string, experienceYears: number, skills: string[], certifications: string[], careerInterests: string[], keywords: string[], educationLevel: string\n}\n\nResume text:\n${resumeText}` }] })
    return safeParseJSON(text, mockProfile)
  } catch {
    return { ...mockProfile, rawPreview: resumeText?.slice(0, 120) }
  }
}

export async function searchOpportunities(profileData, opportunityType = 'all') {
  try {
    const text = await requestClaude({ model: 'claude-sonnet-4-20250514', max_tokens: 2000, tools: [{ type: 'web_search_20250305', name: 'web_search' }], messages: [{ role: 'user', content: `Search the web and find 8-10 real, currently active ${opportunityType} opportunities for a candidate with:\nSkills: ${(profileData.skills || []).join(', ')}\nEducation: ${profileData.degree} in ${profileData.field}\nCGPA: ${profileData.cgpa}\nExperience: ${profileData.experience}\nReturn ONLY a valid JSON array.` }] })
    return safeParseJSON(text, mockOpportunities)
  } catch {
    return mockOpportunities
  }
}

export async function scoreResumeATS(resumeText, jobRequirements) {
  const required = jobRequirements.requiredSkills || []
  const normalized = resumeText.toLowerCase()
  const matchedLocal = required.filter((s) => normalized.includes(s.toLowerCase()))
  const baseScore = required.length ? Math.round((matchedLocal.length / required.length) * 100) : 0

  try {
    const text = await requestClaude({ model: 'claude-sonnet-4-20250514', max_tokens: 1200, messages: [{ role: 'user', content: `Analyze this resume against the job requirements and return ONLY JSON with candidateName, overallScore, matchedSkills, missingSkills, experienceMatch, educationMatch, aiRecommendation, shortlistStatus. Job Requirements: ${JSON.stringify(jobRequirements)} Resume: ${resumeText.slice(0, 2000)}` }] })
    const parsed = safeParseJSON(text, null)
    return parsed || { candidateName: 'Unknown', overallScore: baseScore, matchedSkills: matchedLocal, missingSkills: required.filter((s) => !matchedLocal.includes(s)), experienceMatch: true, educationMatch: true, aiRecommendation: 'Moderate alignment from keyword match.', shortlistStatus: baseScore >= 75 ? 'Shortlist' : baseScore >= 50 ? 'Review' : 'Reject' }
  } catch {
    return { candidateName: 'Unknown', overallScore: baseScore, matchedSkills: matchedLocal, missingSkills: required.filter((s) => !matchedLocal.includes(s)), experienceMatch: true, educationMatch: true, aiRecommendation: 'Scored using local keyword matching.', shortlistStatus: baseScore >= 75 ? 'Shortlist' : baseScore >= 50 ? 'Review' : 'Reject' }
  }
}

export async function scoreMultipleResumes(resumeFiles, jobRequirements) {
  const results = await Promise.all(resumeFiles.map(async (file) => scoreResumeATS(await extractTextFromFile(file), jobRequirements)))
  return results.sort((a, b) => b.overallScore - a.overallScore)
}

export async function generateInsights(profileData) {
  try {
    const text = await requestClaude({ model: 'claude-sonnet-4-20250514', max_tokens: 2000, tools: [{ type: 'web_search_20250305', name: 'web_search' }], messages: [{ role: 'user', content: `Search the web for current job market trends for someone with these skills: ${(profileData.skills || []).join(', ')} in field ${profileData.field}. Return ONLY JSON with skillsAnalysis, skillGaps, emergingIndustries, highDemandCareers, careerSummary.` }] })
    return safeParseJSON(text, mockInsights)
  } catch {
    return mockInsights
  }
}
