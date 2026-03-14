import mammoth from 'mammoth'
import * as pdfjsLib from 'pdfjs-dist'

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`

export async function extractTextFromPDF(file) {
  const arrayBuffer = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
  let text = ''
  for (let i = 1; i <= pdf.numPages; i += 1) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()
    text += `${content.items.map((item) => item.str).join(' ')}\n`
  }
  return text
}

export async function extractTextFromDOCX(file) {
  const arrayBuffer = await file.arrayBuffer()
  const result = await mammoth.extractRawText({ arrayBuffer })
  return result.value
}

export async function extractTextFromFile(file) {
  try {
    const name = file.name.toLowerCase()
    if (file.type === 'application/pdf' || name.endsWith('.pdf')) return extractTextFromPDF(file)
    if (file.type.includes('wordprocessingml') || name.endsWith('.docx')) return extractTextFromDOCX(file)
    if (file.type === 'text/plain' || name.endsWith('.txt')) return file.text()
    throw new Error('Unsupported file format. Please upload PDF, DOCX, or TXT.')
  } catch (error) {
    throw new Error(error.message || 'Could not read this resume. Please try another file.')
  }
}
