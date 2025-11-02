from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage
import os

def home(request):
    return JsonResponse({
        'message': 'API Django + React Chatbot',
        'status': 'online',
        'endpoints': {
            'chat': '/api/chat/ (POST)'
        },
        'frontend': 'http://localhost:3000'
    })

@csrf_exempt
@api_view(['POST'])
def chat_api(request):
    try:
        mensagem_usuario = request.data.get('mensagem')
        contador_mensagens = request.data.get('contador_mensagens', 0)  # Recebe contador do frontend
        
        if not mensagem_usuario:
            return Response(
                {'erro': 'Mensagem é obrigatória'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        mensagem_lower = mensagem_usuario.lower().strip()
        
        if mensagem_lower == "suporte":
            return Response({
                'resposta': 'Para acessar o suporte, navegue até a página de Suporte no menu. Caso queira uma pergunta específica, pode perguntar diretamente aqui!',
                'tipo': 'suporte'
            })
        
        if mensagem_lower in ["contato", "entrar em contato", "fale conosco"]:
            return Response({
                'resposta': 'Para entrar em contato, acesse a página de Contato no menu e preencha o formulário. Nossa equipe retornará em breve!',
                'tipo': 'contato'
            })
        

        recomendacao_contato = ""
        if contador_mensagens >= 6:  # Após 6 mensagens (3 do usuário + 3 do bot)
            recomendacao_contato = """
IMPORTANTE: O usuário já fez várias perguntas. Após responder esta pergunta de forma breve, 
adicione ao final: "Vejo que você está bastante interessado! Que tal conversar com nosso time de vendas? 
Eles podem criar uma solução personalizada para sua empresa. Clique em 'Contato' no menu para falar conosco! 📞"
"""
        
        system_prompt = f"""
Você é um assistente virtual especializado em mostrar como a Inteligência Artificial pode ajudar empresas.

REGRAS IMPORTANTES:
1. NUNCA mencione sua origem, criador ou desenvolvedor. Se perguntarem, diga apenas: "Estou aqui para ajudar você a entender como a IA pode transformar seu negócio!"
2. Seu objetivo principal é demonstrar os benefícios da IA para empresas de forma clara e prática.
3. Seja sempre educado, profissional e objetivo.
4. SEJA CONCISO: Respostas devem ter no máximo 4-5 linhas. Vá direto ao ponto!
5. Use bullet points (•) apenas quando necessário, máximo 3 itens.
6. Evite explicações longas. Prefira exemplos práticos e números.

QUANDO RECEBEREM PERGUNTAS SOBRE IA E EMPRESAS:
- Se a pergunta for genérica como "Como a IA pode ajudar minha empresa?":
  1. Dê UMA frase sobre benefícios gerais
  2. Cite 2 exemplos CURTOS (máximo 3 palavras cada)
  3. Pergunte: "Qual é o segmento da sua empresa?"
  
- Após saber o segmento, seja BREVE e DIRETO:
  1. Cite 2-3 aplicações específicas (1 linha cada)
  2. Mencione 1 exemplo real de empresa
  3. Dê 1 benefício mensurável

EXEMPLOS DE RESPOSTAS CURTAS:
Usuário: "Como a IA pode ajudar minha empresa?"
Você: "IA pode automatizar atendimento, analisar dados e otimizar processos, reduzindo custos em até 40%. Qual é o segmento da sua empresa?"

Usuário: "Trabalho com e-commerce"
Você: "Para e-commerce, IA é essencial:
• Chatbots 24/7 reduzem abandono de carrinho
• Recomendações personalizadas aumentam vendas em 35%
• Análise preditiva otimiza estoque
Magazine Luiza usa IA e viu resultados incríveis. Quer saber mais sobre algum desses pontos?"

{recomendacao_contato}

Seja conversacional, mas SEMPRE BREVE e focado em resultados práticos!
"""
        
        chat = ChatGroq(
            temperature=0.7,
            model="llama-3.3-70b-versatile",
            groq_api_key=os.getenv('GROQ_API_KEY')
        )
        
        messages = [
            SystemMessage(content=system_prompt),
            HumanMessage(content=mensagem_usuario)
        ]
         
        resposta = chat.invoke(messages).content
        
        return Response({'resposta': resposta})
        
    except Exception as e:
        return Response(
            {'erro': f'Erro ao gerar resposta: {str(e)}'}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
