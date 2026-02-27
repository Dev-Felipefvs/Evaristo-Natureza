
import React from 'react';
import { COLORS } from '../constants';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="py-20 bg-zinc-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className={`text-4xl font-bold mb-8 ${COLORS.primary}`}>Política de Privacidade</h1>
        
        <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-zinc-100 space-y-6 text-zinc-700 leading-relaxed">
          <p>
            A <strong>ONG Evaristo em Defesa da Natureza</strong> valoriza a sua privacidade e se compromete a proteger os seus dados pessoais em conformidade com a Lei Geral de Proteção de Dados (LGPD). Esta política descreve de forma transparente como coletamos, usamos, armazenamos e protegemos suas informações.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>1. Identificação da Controladora</h2>
          <p>
            A controladora dos seus dados pessoais é a <strong>ONG Evaristo em Defesa da Natureza</strong>.<br />
            <strong>Endereço:</strong> Barra de São Miguel, Alagoas<br />
            <strong>E-mail para contato:</strong> contato@evaristo.org.br
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>2. Quais Dados São Coletados</h2>
          <p>Coletamos apenas os dados necessários para nossas atividades:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Dados fornecidos por você:</strong> Nome completo, e-mail, telefone, CPF (exclusivamente para emissão de recibos e processamento de doações) e endereço.</li>
            <li><strong>Dados coletados automaticamente:</strong> Endereço IP, tipo de navegador, localização aproximada, cookies e dados de navegação.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>3. Finalidade da Coleta</h2>
          <p>Utilizamos seus dados para as seguintes finalidades:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Processar doações e emitir os respectivos recibos fiscais;</li>
            <li>Entrar em contato para agradecimentos ou informações sobre suas contribuições;</li>
            <li>Enviar newsletters e atualizações sobre nossas ações ambientais (caso tenha consentido);</li>
            <li>Cadastrar voluntários para nossas ações de campo;</li>
            <li>Melhorar a experiência de navegação e funcionalidade do nosso site.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>4. Base Legal para Tratamento</h2>
          <p>O tratamento dos seus dados é realizado com base nas seguintes hipóteses legais:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Consentimento:</strong> Quando você se inscreve em nossa newsletter ou aceita nossos cookies.</li>
            <li><strong>Execução de Contrato:</strong> Para processar e validar suas doações.</li>
            <li><strong>Cumprimento de Obrigação Legal:</strong> Para manutenção de registros fiscais e contábeis exigidos por lei.</li>
            <li><strong>Legítimo Interesse:</strong> Para garantir a segurança e melhoria contínua de nossos serviços.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>5. Compartilhamento de Dados</h2>
          <p>
            Seus dados podem ser compartilhados apenas com parceiros estritamente necessários para a operação, sempre exigindo conformidade com a LGPD:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Plataformas de pagamento (para processamento seguro de transações);</li>
            <li>Serviços de hospedagem e infraestrutura tecnológica;</li>
            <li>Ferramentas de análise de tráfego (como Google Analytics).</li>
          </ul>
          <p className="font-semibold mt-2">
            Importante: Jamais vendemos, alugamos ou comercializamos seus dados pessoais para terceiros.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>6. Armazenamento e Segurança</h2>
          <p>
            Armazenamos seus dados em servidores seguros (em nuvem) e adotamos rigorosas medidas técnicas e administrativas para protegê-los contra acessos não autorizados, perdas, alterações ou qualquer forma de tratamento inadequado.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>7. Direitos do Titular dos Dados</h2>
          <p>Você tem o direito de solicitar a qualquer momento:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>O acesso aos seus dados pessoais;</li>
            <li>A correção de dados incompletos, inexatos ou desatualizados;</li>
            <li>A eliminação de dados desnecessários ou tratados em desconformidade;</li>
            <li>A revogação do seu consentimento;</li>
            <li>A portabilidade dos dados a outro fornecedor de serviço ou produto.</li>
          </ul>
          <p>
            Para exercer seus direitos, entre em contato conosco pelo e-mail: <strong>contato@evaristo.org.br</strong>.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>8. Tempo de Retenção dos Dados</h2>
          <p>
            Manteremos seus dados apenas pelo tempo necessário para cumprir as finalidades para as quais foram coletados, inclusive para fins de cumprimento de obrigações legais, contratuais, de prestação de contas ou requisição de autoridades competentes.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>9. Política de Cookies</h2>
          <p>
            Utilizamos cookies para otimizar sua experiência de navegação e entender como você interage com nosso site. Você pode gerenciar suas preferências de cookies diretamente nas configurações do seu navegador a qualquer momento.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>10. Alterações nesta Política</h2>
          <p>
            Esta política pode ser atualizada periodicamente para refletir mudanças em nossas práticas ou na legislação. Recomendamos que você a revise regularmente.
          </p>

          <div className="mt-8 p-6 bg-emerald-50 rounded-xl border border-emerald-100">
            <h3 className="text-lg font-bold text-emerald-800 mb-2">Compromisso com o Doador</h3>
            <p className="text-emerald-700">
              Reforçamos que os dados dos doadores são utilizados exclusivamente para fins institucionais da ONG Evaristo e não são comercializados sob nenhuma hipótese.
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

export default PrivacyPolicy;
