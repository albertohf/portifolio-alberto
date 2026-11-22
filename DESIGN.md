# Design system

## World
Portfólio editorial de tecnologia: papel claro (#f6f6f0), verde floresta (#243c2c), oliva e superfícies verde-claro. Tipografia Manrope com ênfases em Georgia. Marca tipográfica af.

## Layout
Cabeçalho com navegação por âncoras. Abertura dividida entre proposta de valor e fluxo ilustrativo de lead, IA e CRM. Serviços em linhas abertas com tópicos de escopo e contato contextual. Seção verde dedicada a agências; apresentação pessoal e contato direto encerram a página.

## Responsive behavior
Abaixo de 760px, composição em uma coluna e navegação em segunda linha. Serviços mantêm título e contato juntos, com descrição abaixo. Links de e-mail e WhatsApp reais.

## Interaction and accessibility
Foco visível, link para pular ao conteúdo, navegação sem JavaScript, ícones SVG decorativos e suporte à preferência por movimento reduzido. Animação única no núcleo do fluxo. Sem dependências novas.

## Verification scope
Build de produção concluído e detector mecânico sem apontamentos. Inspeção de DOM em desktop e janela estreita sem overflow ou âncoras inválidas. Capturas bloqueadas pelo conector; revisão visual não concluída. O proprietário solicitou encerrar sem testes adicionais.
Nine-service update, verified in the dev server: lint and build pass; with the page loaded in 1440, 1024, 768 and 390px frames, in pt-PT and es, there was no horizontal overflow, nine unique `service-detail-N` ids, `aria-pressed`/`aria-controls` correct, Tab visits the nine buttons with a 2px focus outline and Enter/Space switch the panel; the three video panels showed the visual and the "coming soon" slot, with no `<video>` in the DOM and no video request on load. A temporary test `media` confirmed no autoplay and no network request until play (test removed). Not verified: reduced-motion emulation (only the CSS rule was added), screen readers, real devices.

## Languages and hero motion
Português de Portugal como idioma inicial, espanhol selecionável por PT/ES ou ?lang=es. Texto, metadados, acessibilidade e mensagens contextuais de WhatsApp acompanham o idioma. A seleção atualiza o URL sem recarregar.
A hero mostra uma página ilustrativa a montar-se: navegador, cabeçalho, conteúdo, componentes e publicação. SVG sem imagens externas; montagem CSS de 3,25 segundos, uma vez por montagem, com botão de repetição. Movimento reduzido apresenta o resultado completo e oculta repetição.
Diagram Design usa os papéis locais: paper #f6f6f0, paper-2 #e7e9dc, ink/accent principal #243c2c, muted #58634e, acento secundário #6a7845, rule #c0c9b2; tipografia Manrope. Identidade local aprovada pelo proprietário.

## Service readability
Service text is 18px, scope labels 16px, titles 24–26px. Darker text, generous line spacing and larger scope boxes apply in both languages and on mobile. CRM and SEO have plain-language explanations. Each service has a labelled contact link, rather than an icon-only action.

## Scroll rhythm
Secções e serviços entram uma vez por idioma com 18px de deslocamento e 650ms de desaceleração; conteúdo visível por defeito. IntersectionObserver com Web Animations API, sem dependências. Mudanças para movimento reduzido interrompem as entradas.
Quatro curvas de baixa opacidade percorrem o fundo visual. Deslocamento total de 50px ligado ao progresso do scroll em navegadores com animation-timeline; nos restantes, linhas estáticas. Sem reprodução contínua nem processamento JavaScript por frame.

## Huashu motion and hierarchy refinement
Source review recorded in .impeccable/huashu-review.md. Approved identity preserved. Supporting body copy raised to 16–18px; navigation and actions to 14px, animation controls to 12px with 44px targets. Background curves sit behind content.
Hero playback has pause/resume in PT/ES; CSS/SVG playback and the scene timer stop when hidden, offscreen or reduced motion is enabled. Remaining scene time survives pauses. The browser frame anchors the assembly; scene arrival lasts 450ms. Supporting entries travel 12px over 520ms with an 80ms delay on supporting copy.

## Interactive section redesign
The initial hero remains. Supporting sections now have their own interactive behaviour, all translated in pt-PT/es:
- Approach: three selectable working stages with a changing explanation, checklist and outcome. Numbers express the actual process order.
- Services: nine accessible selection buttons and a detail panel with a distinct illustrative visual per service: task flow, assistant conversation, page assembly, sales pipeline, search result, security layers, and for the three AI video services (Motion, Edição, Vídeo de produto) shapes on a keyframe curve, a timeline with a cut marker, a video frame with a product block and play icon (decorative, nothing plays). The video services show a discreet "Exemplos em breve" slot; a service can later carry an optional `media` (video or image) with no autoplay and `preload="none"`. On mobile the ninth button spans both columns; from 761px up the buttons use 14px vertical padding so the sticky list fits. All descriptions remain in the markup; inactive panels use native hidden. Scope is presented as a readable 16px checklist, descriptions at 18px.
- Agencies: before/after connection demonstration; pressing the action connects the graph and updates the operational explanation. It demonstrates a concept, not a production integration or measured result.
- About: layered identity composition with restrained perspective that settles on hover.
- Contact: four project choices create a relevant WhatsApp message; no form submission or backend required.
No new dependencies. CSS finite interaction animations; reduced motion retains state changes without transitions. Visual inspection of services at 1440px and services/agency at 390px; no horizontal overflow observed. No automated tests, as requested. Production compilation completed.
