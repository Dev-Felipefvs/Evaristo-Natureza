import React from 'react';
import { COLORS } from '../constants';

const DonationPolicy: React.FC = () => {
  return (
    <div className="py-20 bg-zinc-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className={`text-4xl font-bold mb-8 ${COLORS.primary}`}>Política de Doação</h1>
        
        <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-zinc-100 space-y-6 text-zinc-700 leading-relaxed">
          <p>
            Esta Política de Doações estabelece as diretrizes para a captação, gestão e transparência dos recursos recebidos pela <strong>ONG Evaristo em Defesa da Natureza</strong>. Ao realizar uma doação, você concorda com os termos aqui descritos.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>1. Identificação da Organização</h2>
          <p>
            <strong>Nome:</strong> ONG Evaristo em Defesa da Natureza<br />
            <strong>Cidade/Estado:</strong> Barra de São Miguel, Alagoas<br />
            <strong>E-mail oficial:</strong> contato@evaristo.org.br<br />
            <strong>Finalidade Institucional:</strong> Defesa, preservação e conservação do meio ambiente e promoção do desenvolvimento sustentável.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>2. Finalidade das Doações</h2>
          <p>
            Os recursos arrecadados são vitais para a manutenção de nossas atividades. Seu dinheiro é destinado diretamente para:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Custeio de ações de limpeza ambiental e monitoramento de praias;</li>
            <li>Compra de equipamentos de proteção e trabalho (luvas, sacos, EPIs, ferramentas);</li>
            <li>Logística das ações de campo (transporte, alimentação de voluntários);</li>
            <li>Apoio a comunidades pesqueiras e tradicionais da região;</li>
            <li>Desenvolvimento de projetos educacionais ambientais em escolas e comunidades.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>3. Formas de Doação</h2>
          <p>
            Para facilitar sua contribuição, aceitamos diversas formas de pagamento, todas processadas por plataformas seguras:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>PIX;</li>
            <li>Cartão de Crédito;</li>
            <li>Transferência Bancária.</li>
          </ul>
          <p>
            Utilizamos plataformas intermediadoras de pagamento reconhecidas no mercado (como a Stripe) para garantir a segurança e integridade de cada transação.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>4. Segurança das Transações</h2>
          <p>
            Sua segurança é prioridade. Adotamos as seguintes medidas:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Não armazenamos dados de cartão:</strong> A ONG não tem acesso nem armazena os dados sensíveis do seu cartão de crédito.</li>
            <li><strong>Processamento Seguro:</strong> Os pagamentos são processados integralmente por intermediadores financeiros certificados e especializados.</li>
            <li><strong>Conexão Segura:</strong> Utilizamos conexão criptografada (HTTPS) em todo o nosso site.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>5. Política de Reembolso</h2>
          <p>
            As doações realizadas para a ONG Evaristo são voluntárias e, via de regra, <strong>não reembolsáveis</strong>, pois os recursos são destinados imediatamente ao custeio de nossas atividades sociais e ambientais.
          </p>
          <p>
            Exceções serão avaliadas exclusivamente nos seguintes casos:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Erro técnico comprovado no processamento da transação;</li>
            <li>Cobrança duplicada acidental.</li>
          </ul>
          <p>
            O prazo para solicitação de análise de reembolso nestes casos excepcionais é de até <strong>7 (sete) dias corridos</strong> após a data da transação.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>6. Cancelamento de Doações Recorrentes</h2>
          <p>
            Se você optou por realizar uma doação mensal (recorrente), você tem total liberdade para cancelar a assinatura a qualquer momento.
          </p>
          <p>
            O cancelamento pode ser realizado através do link enviado no e-mail de confirmação da doação ou solicitando diretamente através do nosso e-mail oficial. O cancelamento interrompe cobranças futuras, sem multas ou taxas.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>7. Transparência e Prestação de Contas</h2>
          <p>
            A transparência é um pilar fundamental da nossa atuação e compromisso com a sociedade:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>A ONG poderá divulgar relatórios financeiros periódicos em seus canais oficiais;</li>
            <li>Fotos, vídeos e resultados das ações realizadas são publicados regularmente em nosso site e redes sociais;</li>
            <li>Garantimos que <strong>100% dos recursos arrecadados</strong> são aplicados exclusivamente na finalidade institucional da organização.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>8. Emissão de Recibos</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Um comprovante de doação é enviado automaticamente para o e-mail cadastrado após a confirmação do pagamento pela plataforma.</li>
            <li>Para doações que necessitem de recibo formal ou declaração específica, favor solicitar através do nosso canal de contato, informando os dados da transação.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>9. Contato</h2>
          <p>
            Para dúvidas, solicitações ou informações adicionais sobre doações, nosso canal oficial é:
          </p>
          <p className="mt-2">
            <strong>E-mail:</strong> contato@evaristo.org.br<br />
            <strong>Prazo médio de resposta:</strong> até 48 horas úteis.
          </p>

          <div className="mt-8 p-6 bg-emerald-50 rounded-xl border border-emerald-100 text-center">
            <p className="text-emerald-700 text-lg">
              "Cada doação contribui diretamente para a preservação ambiental e proteção da vida marinha."
            </p>
          </div>

          <p className="mt-8 font-semibold text-sm text-zinc-500">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DonationPolicy;
