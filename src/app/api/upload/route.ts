import { NextRequest, NextResponse } from 'next/server';
import { parseResumeFile, extractResumeData, validateFile } from '@/lib/fileParser';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'Nenhum arquivo foi enviado' },
        { status: 400 }
      );
    }

    // Validar arquivo
    await validateFile(file);

    // Processar arquivo
    const text = await parseResumeFile(file);
    const resumeData = extractResumeData(text);

    return NextResponse.json({
      success: true,
      data: {
        text,
        resume: resumeData,
      },
    });
  } catch (error) {
    console.error('Erro ao processar arquivo:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Erro ao processar arquivo' },
      { status: 500 }
    );
  }
}
