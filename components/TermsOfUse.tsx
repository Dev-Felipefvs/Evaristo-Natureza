import React from 'react';
import { COLORS } from '../constants';

const TermsOfUse: React.FC = () => {
  return (
    <div className="py-20 bg-zinc-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className={`text-4xl font-bold mb-8 ${COLORS.primary}`}>Termos de Uso</h1>
        
        <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-zinc-100 space-y-6 text-zinc-700 leading-relaxed">
          <p>
            Bem-vindo ao site da <strong>ONG Evaristo em Defesa da Natureza</strong>. Estes Termos de Uso regem o acesso e a utilização do nosso portal. Recomendamos a leitura atenta deste documento.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>1. Identificação da Organização</h2>
          <p>
            <strong>Nome:</strong> ONG Evaristo em Defesa da Natureza<br />
            <strong>Cidade/Estado:</strong> Barra de São Miguel, Alagoas<br />
            <strong>E-mail oficial:</strong> contato@evaristo.org.br<br />
            <strong>Finalidade Institucional:</strong> Proteção ambiental e desenvolvimento sustentável.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>2. Aceitação dos Termos</h2>
          <p>
            Ao acessar e utilizar este site, você declara ter lido, compreendido e concordado com os presentes Termos de Uso. O uso contínuo do site implica na aceitação automática de quaisquer atualizações destes termos.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>3. Finalidade do Site</h2>
          <p>
            Este site tem caráter institucional e informativo, com os seguintes objetivos:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Divulgar ações e projetos ambientais da ONG;</li>
            <li>Receber doações para custeio das atividades;</li>
            <li>Cadastrar voluntários interessados em participar das ações;</li>
            <li>Publicar conteúdos educativos sobre preservação ambiental.</li>
          </ul>
          <p>
            Esclarecemos que este portal <strong>não é uma plataforma comercial</strong>.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>4. Obrigações do Usuário</h2>
          <p>
            Ao utilizar nosso site, o usuário compromete-se a:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Não utilizar o site ou seus conteúdos para fins ilegais ou não autorizados;</li>
            <li>Não tentar invadir, comprometer ou testar a vulnerabilidade dos sistemas da ONG;</li>
            <li>Não divulgar informações falsas ou enganosas em nome da organização;</li>
            <li>Não utilizar a marca, logotipo ou identidade visual da ONG sem autorização prévia e expressa.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>5. Propriedade Intelectual</h2>
          <p>
            Todo o conteúdo presente neste site, incluindo mas não se limitando a:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Nome e marca da ONG Evaristo;</li>
            <li>Logotipos e identidade visual;</li>
            <li>Fotografias e vídeos das ações;</li>
            <li>Textos, artigos e materiais institucionais;</li>
          </ul>
          <p>
            São protegidos pelas leis de direitos autorais e propriedade intelectual. É vedada a reprodução, distribuição ou uso comercial sem autorização por escrito.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>6. Doações</h2>
          <p>
            As doações realizadas através do site são atos voluntários e espontâneos de apoio à causa ambiental.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Todas as contribuições seguem as diretrizes da nossa <strong>Política de Doações</strong>;</li>
            <li>A doação não gera nenhum tipo de vínculo contratual, societário ou empregatício com a ONG, limitando-se ao ato de liberalidade do doador.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>7. Cadastro de Voluntários</h2>
          <p>
            Ao preencher formulários de voluntariado no site:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>O voluntário é inteiramente responsável pela veracidade das informações prestadas;</li>
            <li>A ONG poderá entrar em contato para validação e entrevistas;</li>
            <li>O cadastro não garante participação automática nas ações, que depende de confirmação e disponibilidade.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>8. Limitação de Responsabilidade</h2>
          <p>
            A ONG Evaristo em Defesa da Natureza:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Não se responsabiliza por eventuais falhas temporárias, instabilidades ou indisponibilidade do site;</li>
            <li>Não garante o funcionamento ininterrupto ou livre de erros da plataforma;</li>
            <li>Não se responsabiliza pelo conteúdo ou práticas de sites externos linkados em nossas páginas.</li>
          </ul>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>9. Links para Terceiros</h2>
          <p>
            Nosso site pode conter links para plataformas de terceiros (como redes sociais e gateways de pagamento). Ao clicar nesses links, você estará sujeito aos Termos de Uso e Políticas de Privacidade específicos de cada serviço, sobre os quais não temos controle.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>10. Alterações nos Termos</h2>
          <p>
            A ONG reserva-se o direito de atualizar ou modificar estes Termos de Uso a qualquer momento, sem aviso prévio. A nova versão entrará em vigor imediatamente após sua publicação no site. Recomendamos a consulta periódica desta página.
          </p>

          <h2 className={`text-2xl font-bold mt-8 mb-4 ${COLORS.primary}`}>11. Foro Jurídico</h2>
          <p>
            Fica eleito o foro da comarca da sede da ONG (Barra de São Miguel/AL ou foro regional competente) para dirimir eventuais conflitos ou dúvidas oriundas destes Termos de Uso.
          </p>

          <p className="mt-8 font-semibold text-sm text-zinc-500">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
