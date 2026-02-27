import React from 'react';
import { COLORS } from '../constants';

const CookiePolicy: React.FC = () => {
  return (
    <div className="py-20 bg-zinc-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className={`text-4xl font-bold mb-8 ${COLORS.primary}`}>Política de Cookies</h1>
        
        <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-zinc-100 space-y-6 text-zinc-700 leading-relaxed">
          <p>
            A <strong>ONG Evaristo em Defesa da Natureza</strong> utiliza cookies para melhorar a sua experiência de navegação, garantir a segurança do site e analisar a interação dos usuários com nossos conteúdos. Esta política explica o que são cookies, como os utilizamos e como você pode gerenciá-los.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>1. O que são Cookies</h2>
          <p>
            Cookies são pequenos arquivos de texto que são armazenados no seu dispositivo (computador, tablet ou celular) quando você visita um site. Eles servem para "lembrar" suas ações e preferências ao longo do tempo, além de fornecer informações anônimas para melhorar a funcionalidade e segurança da plataforma.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>2. Quais Tipos de Cookies São Utilizados</h2>
          <p>Utilizamos diferentes categorias de cookies para finalidades específicas:</p>
          
          <h3 className="text-lg font-bold text-zinc-800 mt-4">🔹 Cookies Essenciais</h3>
          <p>
            São indispensáveis para o funcionamento correto do site. Eles permitem a navegação, o acesso a áreas seguras e o processamento de formulários (como o de doação). Sem esses cookies, o site pode não funcionar adequadamente.
          </p>

          <h3 className="text-lg font-bold text-zinc-800 mt-4">🔹 Cookies de Desempenho e Análise</h3>
          <p>
            Utilizamos ferramentas como o Google Analytics para coletar dados anônimos sobre como os visitantes usam nosso site. Isso nos ajuda a:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Avaliar o número de visitantes;</li>
            <li>Identificar as páginas mais acessadas;</li>
            <li>Melhorar a estrutura e o conteúdo do site.</li>
          </ul>

          <h3 className="text-lg font-bold text-zinc-800 mt-4">🔹 Cookies de Marketing</h3>
          <p>
            Podem ser utilizados para direcionar campanhas de conscientização e doação (como Meta Ads). Eles ajudam a medir a eficácia das nossas campanhas e a exibir conteúdos mais relevantes para o seu perfil de interesse.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>3. Quais Dados Podem Ser Coletados</h2>
          <p>
            Os cookies podem coletar informações técnicas, tais como:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Endereço IP (Protocolo de Internet);</li>
            <li>Tipo e versão do navegador;</li>
            <li>Tipo de dispositivo (móvel ou desktop);</li>
            <li>Localização geográfica aproximada;</li>
            <li>Tempo de permanência e páginas visitadas.</li>
          </ul>
          <p className="font-semibold text-emerald-700 mt-2">
            Importante: Não coletamos dados pessoais sensíveis (como nome ou documentos) através de cookies.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>4. Finalidade do Uso</h2>
          <p>
            Utilizamos as informações coletadas via cookies para:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Garantir o funcionamento técnico e a segurança do site;</li>
            <li>Melhorar a fluidez e a experiência de navegação;</li>
            <li>Medir o impacto de nossas campanhas de mobilização e doação;</li>
            <li>Tornar nossa comunicação mais eficiente e assertiva.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>5. Gerenciamento de Cookies</h2>
          <p>
            Você tem total controle sobre os cookies. A maioria dos navegadores permite que você:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Visualize os cookies armazenados;</li>
            <li>Bloqueie cookies de sites específicos ou de todos os sites;</li>
            <li>Exclua todos os cookies ao fechar o navegador.</li>
          </ul>
          <p>
            Para gerenciar suas preferências, consulte as configurações de privacidade do seu navegador (Chrome, Firefox, Safari, Edge, etc.).
          </p>
          <p className="text-sm bg-yellow-50 p-4 rounded-lg border border-yellow-100 text-yellow-800 mt-2">
            ⚠️ <strong>Atenção:</strong> Ao desativar cookies essenciais, algumas funcionalidades do site (como realizar uma doação) podem ficar indisponíveis ou não funcionar corretamente.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>6. Consentimento</h2>
          <p>
            Ao continuar navegando em nosso site, você concorda com o uso de cookies conforme descrito nesta Política. Caso não concorde, recomendamos que ajuste as configurações do seu navegador ou interrompa o uso do site.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>7. Atualizações da Política</h2>
          <p>
            A ONG Evaristo reserva-se o direito de alterar esta Política de Cookies a qualquer momento para adequação legal ou técnica. As atualizações serão publicadas nesta página.
          </p>

          <p className="mt-8 font-semibold text-sm text-zinc-500">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;
