// All text on the site, in English, Portuguese and French side by side. Edit here.
// English for the two photo sections is Bravic's own wording; the rest is ours to confirm.
import { l } from '../i18n';

export const CONTACT_EMAIL = 'bravic@bravic.trade';

export const pageTitle = l(
  'Bravic Ltda. | Frozen beef and coffee from Brazil',
  'Bravic Ltda. | Carne bovina congelada e café do Brasil',
  'Bravic Ltda. | Viande bovine surgelée et café du Brésil',
);

export const sections = [
  {
    id: 'connecting-markets',
    title: l('Connecting Markets', 'Conectando Mercados', 'Connecter les marchés'),
    paragraphs: [
      l(
        'Bravic is a Brazilian player in the agricultural commodities market, primarily dealing in frozen beef and coffee.',
        'A Bravic é uma empresa brasileira do mercado de commodities agrícolas, atuando principalmente com carne bovina congelada e café.',
        'Bravic est un acteur brésilien du marché des matières premières agricoles, principalement actif dans la viande bovine surgelée et le café.',
      ),
      l(
        'We serve as a gateway between Brazil and international markets, connecting global partners and facilitating trade.',
        'Atuamos como uma ponte entre o Brasil e os mercados internacionais, conectando parceiros globais e facilitando o comércio.',
        'Nous servons de passerelle entre le Brésil et les marchés internationaux, en reliant des partenaires du monde entier et en facilitant les échanges.',
      ),
    ],
  },
  {
    id: 'generating-opportunities',
    title: l('Generating Opportunities', 'Gerando Oportunidades', 'Créer des opportunités'),
    paragraphs: [
      l(
        'Through strong relationships with key players across the supply chain and service providers, we aim to identify market needs and opportunities, creating value for our partners.',
        'Por meio de relações sólidas com os principais agentes da cadeia de suprimentos e prestadores de serviços, buscamos identificar necessidades e oportunidades de mercado, gerando valor para nossos parceiros.',
        'Grâce à des relations solides avec les acteurs clés de la chaîne d’approvisionnement et les prestataires de services, nous identifions les besoins et les opportunités du marché, en créant de la valeur pour nos partenaires.',
      ),
    ],
  },
];

export const productsTitle = l('Our Products', 'Nossos Produtos', 'Nos produits');

export const products = [
  {
    id: 'beef',
    name: l('Frozen Beef', 'Carne Bovina Congelada', 'Viande bovine surgelée'),
    text: l(
      'Frozen beef cuts from Brazilian producers, shipped in refrigerated containers to international markets.',
      'Cortes de carne bovina congelada de produtores brasileiros, embarcados em contêineres refrigerados para os mercados internacionais.',
      'Découpes de viande bovine surgelée de producteurs brésiliens, expédiées en conteneurs frigorifiques vers les marchés internationaux.',
    ),
  },
  {
    id: 'coffee',
    name: l('Coffee', 'Café', 'Café'),
    text: l(
      'Green Arabica and Conilon (Robusta) coffee from Brazil’s main growing regions.',
      'Café verde Arábica e Conilon (Robusta) das principais regiões produtoras do Brasil.',
      'Café vert Arabica et Conilon (Robusta) des principales régions productrices du Brésil.',
    ),
  },
] as const;

export const contact = {
  title: l('Contact Us', 'Fale Conosco', 'Contactez-nous'),
  text: l(
    'Want more information? Send us a message and we will get back to you.',
    'Quer mais informações? Envie uma mensagem e retornaremos o contato.',
    'Vous souhaitez plus d’informations ? Envoyez-nous un message et nous vous répondrons.',
  ),
};

/** Contact form wording */
export const form = {
  name: l('Name', 'Nome', 'Nom'),
  email: l('Email', 'E-mail', 'E-mail'),
  whatsapp: l('WhatsApp', 'WhatsApp', 'WhatsApp'),
  company: l('Company', 'Empresa', 'Société'),
  message: l('Your message', 'Sua mensagem', 'Votre message'),
  messageHint: l('Product, quantity, destination port…', 'Produto, quantidade, porto de destino…', 'Produit, quantité, port de destination…'),
  optional: l('optional', 'opcional', 'facultatif'),
  send: l('Send', 'Enviar', 'Envoyer'),
  note: l(
    'Opens your email app with your message addressed to us. Nothing is sent until you press send.',
    'Abre seu aplicativo de e-mail com a mensagem endereçada a nós. Nada é enviado até você clicar em enviar.',
    'Ouvre votre messagerie avec le message qui nous est adressé. Rien n’est envoyé avant que vous cliquiez sur envoyer.',
  ),
  opened: l(
    `Your email app should now be open. If nothing opened, write to us at ${CONTACT_EMAIL}.`,
    `Seu aplicativo de e-mail deve estar aberto. Se nada abriu, escreva para ${CONTACT_EMAIL}.`,
    `Votre messagerie devrait être ouverte. Sinon, écrivez-nous à ${CONTACT_EMAIL}.`,
  ),
  errRequired: l('Fill in this field.', 'Preencha este campo.', 'Renseignez ce champ.'),
  errEmail: l('Enter an email like name@company.com.', 'Informe um e-mail como nome@empresa.com.', 'Saisissez un e-mail du type nom@societe.com.'),
  subject: l('Enquiry from', 'Contato de', 'Demande de'),
};

export const ui = {
  skip: l('Skip to content', 'Pular para o conteúdo', 'Aller au contenu'),
  language: l('Language', 'Idioma', 'Langue'),
  home: l('Bravic Ltda., back to top', 'Bravic Ltda., voltar ao topo', 'Bravic Ltda., retour en haut'),
};
