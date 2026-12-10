# Vittorin Enterprise

Site-vitrine oficial da Vittorin Enterprise para aplicativos, tecnologia e inovação, pronto para implantação própria na Cloudflare.

## Experiência pública

- identidade visual responsiva inspirada na marca metálica Vittorin;
- modos claro, escuro e preferência do sistema;
- vitrines filtráveis por categoria;
- cartões de produto com imagem, status, descrição, link externo e teaser individual em vídeo;
- blocos adicionais de recepção com textos, links e destaques;
- escala de interface, tamanho tipográfico, negrito, contraste e fonte personalizada;
- transparência ajustável e fade preto opcional no card inicial de apresentação;
- trilha MP3 opcional em loop, com controle de reprodução para o visitante;
- menu flutuante opcional de contato com botões estilizados para redes sociais;
- área opcional para vídeo promocional;
- layout adaptado para desktop, tablet e celular.
- checkout próprio com preço calculado no servidor e pagamento no Mercado Pago;
- acompanhamento do pedido sem confiar no retorno do navegador.

## Estúdio privado

A rota `/studio*` é protegida pelo Cloudflare Access. O Worker valida o JWT assinado pela Cloudflare e aplica uma segunda autorização no servidor. Apenas `vittorinoenterprise@gmail.com` pode visualizar, carregar mídia ou salvar alterações.

O Estúdio permite editar:

- títulos, subtítulos, avisos, botões, links, cores, logo e imagem principal;
- produtos, ordem, categoria, status, visibilidade e destaque;
- vídeo teaser individual por produto, via upload, YouTube ou Vimeo;
- categorias, descrições, endereços e ordem;
- número de colunas da vitrine;
- vídeo promocional por upload ou URL;
- escala da interface de 60% a 160%, tamanho das letras, negrito e contraste;
- transparência do card inicial de 0% a 100% e fade preto discreto, sem desfoque sobre a logotipo;
- fonte personalizada por upload (WOFF2, WOFF, TTF ou OTF);
- trilha MP3 de fundo, volume inicial e reprodução em loop;
- até 20 elementos adicionais de recepção, ordenáveis e ocultáveis.
- até 20 canais de contato, com rede, link, cor, ordem e visibilidade independentes;
- posição do botão de contato à direita, à esquerda ou centralizado na parte inferior.
- preço, SKU, disponibilidade, estoque e forma de entrega por produto;
- painel privado de pedidos, atualização autoritativa, cancelamento, reembolso e conclusão da entrega.

## Comércio e pagamentos

A camada comercial já está preparada, mas cobranças reais permanecem bloqueadas por padrão. Ela exige, ao mesmo tempo:

1. implantação no ambiente `production`;
2. credenciais produtivas completas do Mercado Pago;
3. webhook produtivo validado por assinatura;
4. `PAYMENTS_ENABLED=1`;
5. produto visível, disponível, vendável e com preço maior que zero.

Sem todas essas condições, nenhum botão de compra real é exibido e a API recusa a criação do pedido. Consulte [PAYMENTS_PRODUCTION.md](./PAYMENTS_PRODUCTION.md) antes da ativação.

## Dados e mídia

O conteúdo estruturado é persistido em D1. Imagens, vídeos, fontes e MP3 enviados pelo Estúdio são armazenados em R2. A preferência de tema permanece apenas no dispositivo do visitante.

Por segurança e pelas políticas dos navegadores, uma trilha configurada tenta iniciar automaticamente, mas alguns visitantes precisarão clicar uma vez em **Ativar trilha**. O controle público permite pausar e retomar o áudio.

## Desenvolvimento

```bash
pnpm install
pnpm run dev
```

Para gerar a versão de produção:

```bash
pnpm run build
```

O Estúdio exige o Cloudflare Access configurado e as variáveis de domínio da equipe e audiência no ambiente implantado. A vitrine pública e o tema podem ser desenvolvidos localmente sem autenticação.

## Implantação

Consulte [CLOUDFLARE_DEPLOYMENT.md](./CLOUDFLARE_DEPLOYMENT.md) para criar D1, R2, Access e configurar o Workers Builds conectado ao GitHub.

## Atelier reservado

`/studio/atelier` abre o catálogo independente do proprietário usando a mesma proteção do Estúdio. Identidade, textos, categorias, contatos, imagens, vídeos, áudio, fontes, cores, escala e vitrines são editados nessa seção. Os formatos galeria, quadrado e compacto têm geometria metálica e não alteram a loja da empresa. A prévia em `/studio/atelier/vitrine` exige autenticação; os pedidos do Atelier ficam em `/studio/pedidos?atelier=1`.

Em **Identidade → Apresentação e tipografia**, a abertura pode ser desativada para mostrar somente o catálogo, preservando seus textos, imagem e ajustes. A transparência de 100% remove todas as camadas de escurecimento e o fundo do texto, mantendo a imagem em sua opacidade original. Título e subtítulo têm tamanhos independentes de 50% a 200% e seleção entre as famílias já usadas pela empresa: Georgia, Avenir Next e monoespaçada. A prévia dos controles reage durante a edição; salvar atualiza os links compartilhados. Configurações anteriores mantêm sua aparência até os novos controles serem usados. As preferências ficam no JSON do Atelier, sem migração adicional ou alteração da loja principal.

O público não recebe links no menu ou produtos do Atelier no catálogo principal. Em **Compartilhamento**, o proprietário gera links aleatórios para toda a coleção ou somente um produto, com validade opcional e revogação individual. Somente hashes são guardados no banco: copie o endereço completo ao criá-lo. Quem possui o endereço pode encaminhá-lo. Páginas compartilhadas não são indexadas nem armazenadas em cache; o servidor também exige um link válido antes de aceitar produtos privados no checkout. Um link de produto não dá acesso ao restante da coleção.

**Criar link curto** gera endereços próprios em `/a/<código>`, com 22 caracteres aleatórios (128 bits) e sem serviço externo. Para a coleção, esse endereço abre a vitrine e mantém a navegação dos produtos em `/a/<código>/<produto>`; para um produto específico, o próprio endereço curto abre diretamente seus detalhes e checkout. Os endereços antigos `/atelier/<chave de 64 caracteres>` continuam válidos. Ambos usam os mesmos controles de autorização, escopo, validade e encerramento no servidor, inclusive no checkout. O formato curto não expõe a chave antiga, não exige alterar o domínio, e não cria acesso adicional durante a implantação. Copie o novo endereço quando ele for mostrado: o banco continua guardando apenas seu hash. Não há migração de dados; encerrar um link não remove compras já realizadas.

Os pagamentos usam a configuração Mercado Pago já existente, com as mesmas verificações de valor, estoque, confirmação e reembolso. Encomendas usam entrega manual. Downloads exigem um arquivo de até 50 MB (ZIP, PDF, MCWORLD, MCPACK, SCHEM, SCHEMATIC, LITEMATIC ou NBT), guardado em área privada do R2. O arquivo é copiado como referência imutável no item vendido; só um pedido confirmado e seu token de acompanhamento permitem baixar. Cancelamentos e reembolsos bloqueiam novos downloads. Arquivos não são publicados na rota pública de mídia.

A migração `0007_private_atelier.sql` e o bootstrap idempotente adicionam a separação dos catálogos. Nenhum preço, produto, link compartilhado ou arquivo real é criado pela implantação. Os testes de integração em `tests/atelier.test.mjs` usam SQLite e um pagamento simulado para verificar isolamento, permissões, links, estoque e downloads.

## Ofertas Juris Immersive

O Estúdio permite definir quais acessos acompanham cada oferta: Learn, Processus avulso ou ambos. As duas novas ofertas são criadas como rascunhos ocultos, sem preço e sem venda habilitada, ao lado de um Learn existente. Valores e configurações já existentes não são substituídos.

Defina os preços no Estúdio antes de habilitar a venda. Quando os três valores estiverem definidos, o pacote deve custar mais que o Learn e menos que a soma do Learn com o Addon avulso. Cada oferta com entrega automática precisa de um SKU exclusivo. A licença é pessoal, de uma unidade por e-mail.

O checkout grava os acessos no item do pedido e a entrega assinada versão 2 usa esse registro tanto na liberação quanto no reembolso, mesmo após uma edição do catálogo. Pedidos antigos recebem por padrão apenas Learn; eventos antigos pendentes mantêm seu formato original.

Publique a atualização das contas no Worker `juris-immersive-mobile` antes desta versão. Os endereços e segredos existentes de entrega são mantidos. A migração `0006_product_access_snapshots.sql` descreve o esquema; a produção Cloudflare mantém o bootstrap idempotente de colunas em `db/index.ts`.

`npm test` inclui testes isolados do SQL real do checkout, concorrência na edição, preservação de preços, ofertas em rascunho e entrega após mudança do catálogo. Nenhuma cobrança real é feita nesses testes.
