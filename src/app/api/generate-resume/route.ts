import { NextRequest, NextResponse } from 'next/server';
import { aiService } from '@/lib/ai';

export async function POST(request: NextRequest) {
  try {
    const { personalInfo, jobPosting } = await request.json();

    if (!personalInfo) {
      return NextResponse.json(
        { error: 'Informações pessoais são obrigatórias' },
        { status: 400 }
      );
    }

    // Verificar se IA está disponível (incluindo modo demo)
    const isAvailable = await aiService.isAvailable();
    if (!isAvailable) {
      return NextResponse.json(
        { error: 'Serviço de IA não está disponível.' },
        { status: 503 }
      );
    }

    const generatedResume = await aiService.generateResume(personalInfo, jobPosting);
    const explanation = await aiService.explainResumeChoices(generatedResume, jobPosting);

    return NextResponse.json({
      success: true,
      data: {
        resume: generatedResume,
        explanation,
      },
    });
  } catch (error) {
    console.error('Erro ao gerar currículo:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Erro ao gerar currículo' },
      { status: 500 }
    );
  }
}
