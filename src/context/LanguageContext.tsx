import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'pt' | 'en';

export interface Translations {
  nav: {
    catalog: string;
    drumKits: string;
    samples: string;
    presets: string;
    publishKit: string;
    cart: string;
    profile: string;
    login: string;
    logout: string;
    fullCatalog: string;
    emptyCart: string;
    producer: string;
  };
  catalog: {
    title: string;
    showing: string;
    searchPlaceholder: string;
    filters: string;
    category: string;
    allCategories: string;
    drumKit: string;
    samplePack: string;
    presetBank: string;
    priceRange: string;
    tags: string;
    allTags: string;
    noTagsYet: string;
    sortBy: string;
    sortDefault: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortAlphabetical: string;
    clearFilters: string;
    noAudioFound: string;
    noAudioFoundDesc: string;
    resetFilters: string;
    files: string;
    by: string;
    addToCart: string;
    inCart: string;
    listenOnVinyl: string;
    pausePreview: string;
    activeFilters: string;
    clearAll: string;
    removeTag: string;
    loadMore: string;
    minPrice: string;
    maxPrice: string;
    kitTags: string;
    results: string;
  };
  home: {
    heroTitlePrefix: string;
    heroSubtitle: string;
    exploreKits: string;
    sellKit: string;
    drumKitsTitle: string;
    drumKitsSubtitle: string;
    viewAll: string;
    noDrumKits: string;
    noDrumKitsDesc: string;
    publishSoundKit: string;
    samplePacksTitle: string;
    samplePacksSubtitle: string;
    noSamplePacks: string;
    noSamplePacksDesc: string;
    publishSamplePack: string;
    presetBanksTitle: string;
    presetBanksSubtitle: string;
    noPresetBanks: string;
    noPresetBanksDesc: string;
    publishPresetBank: string;
    newBadge: string;
    newPreset: string;
    publishPresetsDesc: string;
  };
  common: {
    langPt: string;
    langEn: string;
    switchLang: string;
  };
  auth: {
    signInTitle: string;
    signUpTitle: string;
    emailPlaceholder: string;
    passwordPlaceholder: string;
    producerOrUsernamePlaceholder: string;
    forgotPasswordLink: string;
    orSignInWithGoogle: string;
    orSignUpWithGoogle: string;
    continueWithGoogle: string;
    loginButton: string;
    loginLoading: string;
    signUpButton: string;
    signUpLoading: string;
    newHereTitle: string;
    newHereDesc: string;
    oneOfUsTitle: string;
    oneOfUsDesc: string;
    fillThisField: string;
    validEmailRequired: string;
    passwordRequirements: string;
    passwordsDoNotMatch: string;
    hidePassword: string;
    showPassword: string;
    recoveryTitle: string;
    recoveryDesc: string;
    registeredEmailPlaceholder: string;
    sendResetLink: string;
    sending: string;
    backToLogin: string;
    alreadyHaveToken: string;
    resetPasswordHere: string;
    newPasswordTitle: string;
    newPasswordDesc: string;
    tokenPlaceholder: string;
    newPasswordPlaceholder: string;
    confirmPasswordPlaceholder: string;
    saveNewPassword: string;
    saving: string;
    fillNewPassword: string;
    tokenRequired: string;
    passwordResetSuccess: string;
    passwordResetLoginPrompt: string;
    activeSession: string;
    goToProfile: string;
    signOut: string;
    home: string;
    close: string;
    userRegisteredSuccess: string;
    registrationSuccessPrompt: string;
    loggedInSuccess: string;
    recoveryEmailSent: string;
    recoveryRequestFailed: string;
    resetFailed: string;
    apiAuthFailed: string;
    apiRegisterFailed: string;
    socialUnavailable: string;
  };
  footer: {
    terms: string;
    privacy: string;
    contact: string;
    support: string;
    rights: string;
  };
  modals: {
    orderComplete: string;
    purchaseAdded: string;
    shoppingCart: string;
    ready: string;
    emptyCart: string;
    grandTotal: string;
    receiveLink: string;
    emailPlaceholder: string;
    checkout: string;
    by: string;
    remove: string;
    acknowledged: string;
  };
  player: {
    seek: string;
    inCart: string;
    addFor: string;
    close: string;
    viewKit: string;
    pause: string;
    play: string;
    back10: string;
    forward10: string;
    loopOn: string;
    loopOff: string;
    toggleLoop: string;
    mute: string;
    unmute: string;
  };
  details: {
    back: string;
    playing: string;
    clickToListen: string;
    listenPreview: string;
    pausePreview: string;
    royaltyFree: string;
    personalLicense: string;
    demoPreview: string;
    contents: string;
    presets: string;
    totalFiles: string;
    noDescription: string;
    inCart: string;
    addToCart: string;
    buyNow: string;
    by: string;
  };
  profile: {
    editProfile: string;
    myKits: string;
    forSale: string;
    settings: string;
    purchased: string;
    lifetime: string;
    noPurchases: string;
    licenseNotice: string;
    downloadZip: string;
    activeListings: string;
    listingsSubtitle: string;
    noListings: string;
    sellNotice: string;
    active: string;
    files: string;
    accountPreferences: string;
    themeAppearance: string;
    themeDescription: string;
    darkActive: string;
    lightActive: string;
    lightMode: string;
    darkMode: string;
    emailNotifications: string;
    emailNotificationsDesc: string;
    twoFactor: string;
    twoFactorDesc: string;
    payoutCurrency: string;
    payoutDescription: string;
    imageTooLarge: string;
    imageFile: string;
    newPhoto: string;
    nameRequired: string;
    changesSaved: string;
    extracting: string;
    downloaded: string;
    newDisplayName: string;
    location: string;
    bioSummary: string;
    saveInfo: string;
    cancel: string;
    avatarUploadHint: string;
    deactivateKit: string;
    deactivateConfirm: string;
    deactivatedSuccess: string;
  };
  sell: {
    title: string;
    subtitle: string;
    visitorWarning: string;
    loginOrRegister: string;
    publishedTitle: string;
    publishedDesc: string;
    viewCatalog: string;
    myKits: string;
    publishAnother: string;
    metadata: string;
    kitTitle: string;
    titlePlaceholder: string;
    category: string;
    drumKit: string;
    samplePack: string;
    serumBank: string;
    midiKit: string;
    price: string;
    description: string;
    descriptionPlaceholder: string;
    assets: string;
    coverImage: string;
    preview: string;
    changeArtwork: string;
    dropCover: string;
    browseFiles: string;
    coverHint: string;
    audioDemo: string;
    noAudioChosen: string;
    pause: string;
    listen: string;
    browse: string;
    mainZip: string;
    autoBreakdown: string;
    noFileSelected: string;
    browseZip: string;
    readingZip: string;
    identifiedFolders: string;
    contents: string;
    totalFiles: string;
    resetDefault: string;
    contentsDesc: string;
    autoSync: string;
    removeItem: string;
    addComponent: string;
    loginRequired: string;
    requiredFields: string;
    zipReadError: string;
    activeTags: string;
    customTagPlaceholder: string;
    addTag: string;
    resetBreakdownHint: string;
    componentPlaceholder: string;
    quantity: string;
    cancelDraft: string;
    taxonomy: string;
    addCustomTags: string;
    suggestedTags: string;
    publishLoading: string;
    publishFailed: string;
    progressStarting: string;
    progressCover: string;
    progressDemo: string;
    progressPackage: string;
    progressSaving: string;
    foldersDetected: string;
    filesDetected: string;
    publishKitButton: string;
  };
  app: {
    renderErrorTitle: string;
    unexpectedError: string;
    reload: string;
    catalogLoadWarning: string;
    signedIn: string;
    loggedOut: string;
    accountCreatedLogin: string;
    accountCreatedContinue: string;
    noKitSelected: string;
    publishPrompt: string;
    publishFirst: string;
  };
}

const translations: Record<Language, Translations> = {
  pt: {
    nav: {
      catalog: 'Catálogo',
      drumKits: 'Drum Kits',
      samples: 'Samples',
      presets: 'Presets',
      publishKit: 'Publicar Kit',
      cart: 'Carrinho',
      profile: 'Meu Perfil',
      login: 'Entrar',
      logout: 'Sair',
      fullCatalog: 'Catálogo Completo',
      emptyCart: 'Vazio',
      producer: 'Produtor',
    },
    catalog: {
      title: 'Catálogo',
      showing: 'Exibindo {displayed} de {total} itens sonoros',
      searchPlaceholder: 'Buscar sound kits, tags, produtores...',
      filters: 'Filtros & Categorias',
      category: 'Categoria',
      allCategories: 'Todas as Categorias',
      drumKit: 'Drum Kit',
      samplePack: 'Sample Pack',
      presetBank: 'Preset Bank',
      priceRange: 'Faixa de Preço',
      tags: 'Tags do Sound Kit',
      allTags: 'Todas as tags',
      noTagsYet: 'Nenhuma tag disponível no momento.',
      sortBy: 'Ordenar Por',
      sortDefault: 'Padrão (Recomendados)',
      sortPriceAsc: 'Menor Preço',
      sortPriceDesc: 'Maior Preço',
      sortAlphabetical: 'Ordem Alfabética (A-Z)',
      clearFilters: 'Limpar Filtros',
      noAudioFound: 'Nenhum sound kit encontrado',
      noAudioFoundDesc: 'Não encontramos nenhum kit que corresponda aos filtros e tags selecionados.',
      resetFilters: 'Restaurar Filtros',
      files: 'Arquivos',
      by: 'Por',
      addToCart: 'Adicionar ao Carrinho',
      inCart: 'No Carrinho',
      listenOnVinyl: 'Ouvir prévia no vinil',
      pausePreview: 'Pausar prévia',
      activeFilters: 'Filtros ativos:',
      clearAll: 'Limpar todos',
      removeTag: 'Remover tag',
      loadMore: 'Carregar mais',
      minPrice: 'Mínimo',
      maxPrice: 'Máximo',
      kitTags: 'Tags dos SoundKits',
      results: 'resultados',
    },
    home: {
      heroTitlePrefix: 'Seu arsenal para',
      heroSubtitle: 'O maior portal de Drum Kits, Samples e Presets. Sons essenciais curados para elevar suas produções musicais.',
      exploreKits: 'Explorar Kits',
      sellKit: 'Venda seu Kit',
      drumKitsTitle: 'Drum Kits',
      drumKitsSubtitle: 'Pacotes de percussão e bateria autoral',
      viewAll: 'Ver todos',
      noDrumKits: 'Nenhum Drum Kit cadastrado',
      noDrumKitsDesc: 'Adicione os sons e kits autorais da sua equipe para exibi-los aqui no catálogo.',
      publishSoundKit: '+ Publicar Sound Kit',
      samplePacksTitle: 'Sample Packs',
      samplePacksSubtitle: 'Melodias, vocal chops & loops de texturas',
      noSamplePacks: 'Nenhum Sample Pack cadastrado',
      noSamplePacksDesc: 'Adicione suas próprias melodias, loops e texturas autorais na plataforma.',
      publishSamplePack: '+ Publicar Sample Pack',
      presetBanksTitle: 'Preset Banks',
      presetBanksSubtitle: 'Wavetables e presets para sintetizadores modernos',
      noPresetBanks: 'Nenhum Preset Bank cadastrado',
      noPresetBanksDesc: 'Disponibilize seus próprios presets de Serum, Vital ou sintetizadores autorais.',
      publishPresetBank: '+ Publicar Presets',
      newBadge: 'Novo',
      newPreset: '+ Novo kit',
      publishPresetsDesc: 'Publicar novos presets autorais',
    },
    common: {
      langPt: 'Português (BR)',
      langEn: 'English (US)',
      switchLang: 'Mudar idioma',
    },
    auth: {
      signInTitle: 'Entrar',
      signUpTitle: 'Cadastrar',
      emailPlaceholder: 'E-mail',
      passwordPlaceholder: 'Senha',
      producerOrUsernamePlaceholder: 'Nome do Produtor / Usuário',
      forgotPasswordLink: 'Esqueceu sua senha?',
      orSignInWithGoogle: 'Ou entre com o Google',
      orSignUpWithGoogle: 'Ou cadastre-se com o Google',
      continueWithGoogle: 'Continuar com o Google',
      loginButton: 'Entrar',
      loginLoading: 'Autenticando...',
      signUpButton: 'Cadastrar',
      signUpLoading: 'Cadastrando...',
      newHereTitle: 'Novo por aqui?',
      newHereDesc: 'Junte-se à nossa comunidade de produtores. Crie sua conta em poucos segundos!',
      oneOfUsTitle: 'Já tem uma conta?',
      oneOfUsDesc: 'Bem-vindo de volta! Entre com sua conta para continuar produzindo.',
      fillThisField: 'Preencha este campo.',
      validEmailRequired: 'Insira um endereço de e-mail válido.',
      passwordRequirements: 'Mínimo de 8 caracteres (letras e números).',
      passwordsDoNotMatch: 'As senhas não coincidem.',
      hidePassword: 'Ocultar senha',
      showPassword: 'Ver senha',
      recoveryTitle: 'Recuperação',
      recoveryDesc: 'Insira seu e-mail cadastrado para receber as instruções de redefinição de senha.',
      registeredEmailPlaceholder: 'E-mail cadastrado',
      sendResetLink: 'Enviar Link',
      sending: 'Enviando...',
      backToLogin: 'Voltar ao login',
      alreadyHaveToken: 'Já tem um token?',
      resetPasswordHere: 'Redefinir senha aqui',
      newPasswordTitle: 'Nova Senha',
      newPasswordDesc: 'Crie uma nova senha de no mínimo 8 caracteres (com letras e números).',
      tokenPlaceholder: 'Token recebido por e-mail',
      newPasswordPlaceholder: 'Nova senha (mín. 8 caracteres)',
      confirmPasswordPlaceholder: 'Confirmar nova senha',
      saveNewPassword: 'Salvar Nova Senha',
      saving: 'Salvando...',
      fillNewPassword: 'Preencha a nova senha.',
      tokenRequired: 'Insira o token de recuperação.',
      passwordResetSuccess: 'Senha redefinida com sucesso!',
      passwordResetLoginPrompt: 'Senha redefinida com sucesso! Faça login com sua nova senha.',
      activeSession: 'Sessão Ativa',
      goToProfile: 'Acessar Perfil',
      signOut: 'Encerrar Sessão',
      home: 'Início',
      close: 'Fechar',
      userRegisteredSuccess: 'Usuário cadastrado com sucesso! Redirecionando...',
      registrationSuccessPrompt: 'Cadastro realizado! Digite sua senha para entrar.',
      loggedInSuccess: 'Logado com Êxito',
      recoveryEmailSent: 'E-mail de recuperação enviado com sucesso! Verifique sua caixa de entrada.',
      recoveryRequestFailed: 'Falha ao solicitar recuperação de senha.',
      resetFailed: 'Falha ao redefinir a senha. Token inválido ou expirado.',
      apiAuthFailed: 'Falha na autenticação via API.',
      apiRegisterFailed: 'Falha ao registrar conta no back-end.',
      socialUnavailable: 'Login social não está disponível neste ambiente. Use seu e-mail e senha cadastrados.',
    },
    footer: {
      terms: 'Termos', privacy: 'Privacidade', contact: 'Contato', support: 'Suporte',
      rights: 'Todos os direitos reservados.',
    },
    modals: {
      orderComplete: 'Pedido concluído!', purchaseAdded: 'Os sons adquiridos foram adicionados ao seu perfil em "Meus Kits". Confira sua caixa de entrada.',
      shoppingCart: 'Carrinho de compras', ready: 'itens prontos', emptyCart: 'Seu carrinho está vazio. Adicione pacotes no catálogo.',
      grandTotal: 'Total', receiveLink: 'Receber link de download em:', emailPlaceholder: 'exemplo: produtor@soniclab.com',
      checkout: 'Finalizar compra', by: 'Por', remove: 'Remover', acknowledged: 'Entendi',
    },
    player: {
      seek: 'Arrastar para avançar ou voltar', inCart: 'No carrinho', addFor: 'Adicionar por', close: 'Fechar reprodutor',
      viewKit: 'Ver kit completo', pause: 'Pausar', play: 'Reproduzir', back10: 'Voltar 10 segundos',
      forward10: 'Avançar 10 segundos', loopOn: 'Loop ativado', loopOff: 'Ativar loop', toggleLoop: 'Alternar loop',
      mute: 'Mutar', unmute: 'Desmutar',
    },
    details: {
      back: 'Voltar à lista', playing: '33 RPM EM EXECUÇÃO', clickToListen: 'Clique para ouvir',
      listenPreview: 'Ouvir prévia', pausePreview: 'Pausar prévia', royaltyFree: 'Livre de royalties',
      personalLicense: 'Licença pessoal', demoPreview: 'Prévia demonstrativa', contents: 'Detalhamento do conteúdo',
      presets: 'Presets', totalFiles: 'Arquivos totais', noDescription: 'Nenhuma descrição fornecida.',
      inCart: 'No carrinho', addToCart: 'Adicionar ao carrinho', buyNow: 'Comprar agora (Express)',
      by: 'Por',
    },
    profile: {
      editProfile: 'Editar perfil', myKits: 'Meus Kits', forSale: 'À venda', settings: 'Configurações',
      purchased: 'Kits comprados e licenças', lifetime: 'Downloads vitalícios sem royalties',
      noPurchases: 'Você ainda não comprou nenhum produto.', licenseNotice: 'As licenças serão registradas automaticamente após a compra.',
      downloadZip: 'Baixar ZIP', activeListings: 'Anúncios ativos', listingsSubtitle: 'Seu catálogo enviado e expansões de presets',
      noListings: 'Você ainda não tem itens à venda.', sellNotice: 'Clique em "Publicar" no menu para publicar seu primeiro kit.',
      active: 'Ativo', files: 'Arquivos', accountPreferences: 'Preferências da conta',
      themeAppearance: 'Aparência do tema', themeDescription: 'Alterne entre os modos claro e escuro. A preferência é salva automaticamente no navegador.',
      darkActive: 'Modo escuro ativo', lightActive: 'Modo claro ativo', lightMode: 'Modo claro', darkMode: 'Modo escuro',
      emailNotifications: 'Notificações por e-mail', emailNotificationsDesc: 'Receba um alerta por e-mail quando alguém comprar ou comentar sobre seus packs.',
      twoFactor: 'Autenticação de dois fatores (2FA)', twoFactorDesc: 'Exija um segundo fator para proteger sua biblioteca e seus recebimentos.',
      payoutCurrency: 'Moeda padrão de recebimento', payoutDescription: 'As conversões usarão as taxas atuais do ambiente durante os pagamentos.',
      imageTooLarge: 'A imagem deve ter menos de 2 MB.',
      imageFile: 'Solte um arquivo de imagem (PNG/JPG).',
      newPhoto: 'Nova foto preparada. Clique em "Salvar informações" para aplicar.',
      nameRequired: 'Preencha o campo de nome de exibição.',
      changesSaved: 'Alterações do perfil salvas com sucesso.',
      extracting: 'Extraindo faixas de áudio',
      downloaded: 'Download concluído',
      newDisplayName: 'Novo nome de exibição',
      location: 'Localização',
      bioSummary: 'Descrição resumida',
      saveInfo: 'Salvar informações',
      cancel: 'Cancelar',
      avatarUploadHint: 'Clique ou arraste uma imagem para alterar o avatar',
      deactivateKit: 'Desativar kit',
      deactivateConfirm: 'Deseja desativar este SoundKit?',
      deactivatedSuccess: 'SoundKit desativado com sucesso.',
    },
    sell: {
      title: 'Publicar SoundKit', subtitle: 'Envie seus pacotes de samples, drum kits ou presets para o catálogo da plataforma.',
      visitorWarning: 'Você está em modo visitante. Faça login para associar o SoundKit ao seu perfil de produtor.',
      loginOrRegister: 'Entrar / Cadastrar', publishedTitle: 'SoundKit publicado com sucesso!',
      publishedDesc: 'foi registrado no sistema e já está disponível no catálogo e no seu perfil.',
      viewCatalog: 'Ver no catálogo', myKits: 'Meus Kits (Perfil)', publishAnother: 'Publicar outro kit',
      metadata: 'Metadados', kitTitle: 'Título do kit', titlePlaceholder: 'Ex.: TR-808 Analog Stems',
      category: 'Categoria', drumKit: 'Drum Kit', samplePack: 'Sample Pack', serumBank: 'Serum Bank', midiKit: 'MIDI Kit',
      price: 'Preço (USD)', description: 'Descrição',
      descriptionPlaceholder: 'Descreva as características sonoras, sintetizadores, conteúdo e formatos compatíveis...',
      assets: 'Arquivos', coverImage: 'Imagem de capa', preview: 'Prévia', changeArtwork: 'Alterar arte',
      dropCover: 'Arraste a capa ou', browseFiles: 'selecionar arquivos locais', coverHint: '1000x1000px, JPG/PNG recomendado',
      audioDemo: 'Áudio demo (WAV/MP3/FLAC)', noAudioChosen: 'Nenhum áudio selecionado', pause: 'Pausar', listen: 'Ouvir',
      browse: 'Selecionar', mainZip: 'Arquivo principal (pacote ZIP)', autoBreakdown: 'Detalhamento automático ativo',
      noFileSelected: 'Nenhum arquivo selecionado (.zip)', browseZip: 'Selecionar ZIP', readingZip: 'Lendo pastas internas do arquivo ZIP...',
      identifiedFolders: 'Pastas identificadas no ZIP', contents: 'Detalhamento do conteúdo',
      totalFiles: 'Total de arquivos', resetDefault: 'Restaurar padrão',
      contentsDesc: 'Personalize os componentes e quantidades deste SoundKit. Essas informações aparecerão na página de detalhes.',
      autoSync: 'Sincronização automática', removeItem: 'Remover item', addComponent: 'Adicionar componente ao SoundKit',
      loginRequired: 'Faça login na sua conta antes de publicar um SoundKit.',
      requiredFields: 'Preencha os campos obrigatórios: título, preço e descrição.',
      zipReadError: 'Não foi possível ler as pastas internas do arquivo ZIP. Ajuste os valores manualmente abaixo.',
      activeTags: 'Tags selecionadas',
      customTagPlaceholder: 'Digite uma tag personalizada (ex: ACID, GLITCH)...',
      addTag: 'Adicionar tag',
      resetBreakdownHint: 'Restaurar componentes sugeridos para a categoria',
      componentPlaceholder: 'Nome do componente (ex: 808s, Kicks, Serum Leads...)',
      quantity: 'Qtd.',
      cancelDraft: 'Cancelar rascunho',
      taxonomy: 'Tags e organização',
      addCustomTags: 'Adicionar tags personalizadas',
      suggestedTags: 'Sugestões de tags (toque para selecionar)',
      publishLoading: 'Publicando...',
      publishFailed: 'Erro ao publicar o kit no servidor.',
      progressStarting: 'Iniciando envio para o servidor...',
      progressCover: '1/4: Enviando imagem de capa...',
      progressDemo: '2/4: Enviando áudio demo e processando waveform...',
      progressPackage: '3/4: Enviando pacote ZIP...',
      progressSaving: '4/4: Salvando SoundKit no banco de dados...',
      foldersDetected: '✓ {count} pasta(s) detectada(s) no ZIP: {summary} • Total: {total} arquivos',
      filesDetected: '✓ {count} arquivo(s) detectado(s) no ZIP.',
      publishKitButton: 'Publicar kit',
    },
    app: {
      renderErrorTitle: 'Algo deu errado ao renderizar esta área', unexpectedError: 'Ocorreu uma falha inesperada.',
      reload: 'Recarregar visualização', catalogLoadWarning: 'Falha ao carregar SoundKits do servidor:',
      signedIn: 'Login realizado com sucesso', loggedOut: 'Sessão encerrada. Você está em modo visitante.',
      accountCreatedLogin: 'Conta criada com sucesso! Faça login com seu e-mail e senha.',
      accountCreatedContinue: 'Conta criada com sucesso! Faça login para continuar.',
      noKitSelected: 'Nenhum SoundKit selecionado', publishPrompt: 'Publique seus próprios kits para visualizá-los e ouvi-los aqui.',
      publishFirst: 'Publicar primeiro kit',
    },
  },
  en: {
    nav: {
      catalog: 'Catalog',
      drumKits: 'Drum Kits',
      samples: 'Samples',
      presets: 'Presets',
      publishKit: 'Publish Kit',
      cart: 'Cart',
      profile: 'My Profile',
      login: 'Sign In',
      logout: 'Log Out',
      fullCatalog: 'Full Catalog',
      emptyCart: 'Empty',
      producer: 'Producer',
    },
    catalog: {
      title: 'Catalog',
      showing: 'Showing {displayed} of {total} sonic assets',
      searchPlaceholder: 'Search sound kits, tags, creators...',
      filters: 'Filters & Categories',
      category: 'Category',
      allCategories: 'All Categories',
      drumKit: 'Drum Kit',
      samplePack: 'Sample Pack',
      presetBank: 'Preset Bank',
      priceRange: 'Price Range',
      tags: 'Sound Kit Tags',
      allTags: 'All tags',
      noTagsYet: 'No tags available yet.',
      sortBy: 'Sort By',
      sortDefault: 'Default (Featured)',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortAlphabetical: 'Alphabetical (A-Z)',
      clearFilters: 'Clear Filters',
      noAudioFound: 'No sound kits found',
      noAudioFoundDesc: "We couldn't find any kits matching your selected filters and tags.",
      resetFilters: 'Reset Filters',
      files: 'Files',
      by: 'By',
      addToCart: 'Add to Cart',
      inCart: 'In Cart',
      listenOnVinyl: 'Listen preview on vinyl',
      pausePreview: 'Pause preview',
      activeFilters: 'Active filters:',
      clearAll: 'Clear all',
      removeTag: 'Remove tag',
      loadMore: 'Load more',
      minPrice: 'Min',
      maxPrice: 'Max',
      kitTags: 'SoundKit tags',
      results: 'results',
    },
    home: {
      heroTitlePrefix: 'Your arsenal for',
      heroSubtitle: 'The largest hub for Drum Kits, Samples and Presets. Curated essential sounds to elevate your musical productions.',
      exploreKits: 'Explore Kits',
      sellKit: 'Sell your Kit',
      drumKitsTitle: 'Drum Kits',
      drumKitsSubtitle: 'Engineered percussion & drum packs',
      viewAll: 'View all',
      noDrumKits: 'No Drum Kits registered',
      noDrumKitsDesc: 'Upload your team original sounds and kits to display them here in the catalog.',
      publishSoundKit: '+ Publish Sound Kit',
      samplePacksTitle: 'Sample Packs',
      samplePacksSubtitle: 'Melodics, vocal chops & SFX loop textures',
      noSamplePacks: 'No Sample Packs registered',
      noSamplePacksDesc: 'Upload your own melody loops, chords and textures to the platform.',
      publishSamplePack: '+ Publish Sample Pack',
      presetBanksTitle: 'Preset Banks',
      presetBanksSubtitle: 'Wavetables and presets for modern synthesizers',
      noPresetBanks: 'No Preset Banks registered',
      noPresetBanksDesc: 'Offer your custom Serum, Vital or synthesizer banks.',
      publishPresetBank: '+ Publish Presets',
      newBadge: 'New',
      newPreset: '+ New kit',
      publishPresetsDesc: 'Publish new original presets',
    },
    common: {
      langPt: 'Português (BR)',
      langEn: 'English (US)',
      switchLang: 'Change language',
    },
    auth: {
      signInTitle: 'Sign in',
      signUpTitle: 'Sign up',
      emailPlaceholder: 'Email',
      passwordPlaceholder: 'Password',
      producerOrUsernamePlaceholder: 'Producer / Username',
      forgotPasswordLink: 'Forgot password?',
      orSignInWithGoogle: 'Or sign in with Google',
      orSignUpWithGoogle: 'Or sign up with Google',
      continueWithGoogle: 'Continue with Google',
      loginButton: 'Sign In',
      loginLoading: 'Signing in...',
      signUpButton: 'Sign Up',
      signUpLoading: 'Creating account...',
      newHereTitle: 'New here?',
      newHereDesc: 'Join us today and discover a world of possibilities. Create your account in seconds!',
      oneOfUsTitle: 'One of us?',
      oneOfUsDesc: 'Welcome back! Sign in to continue your journey with us.',
      fillThisField: 'Please fill in this field.',
      validEmailRequired: 'Please enter a valid email address.',
      passwordRequirements: 'Minimum of 8 characters (letters and numbers).',
      passwordsDoNotMatch: 'Passwords do not match.',
      hidePassword: 'Hide password',
      showPassword: 'Show password',
      recoveryTitle: 'Password Recovery',
      recoveryDesc: 'Enter your registered email to receive password reset instructions.',
      registeredEmailPlaceholder: 'Registered email',
      sendResetLink: 'Send Link',
      sending: 'Sending...',
      backToLogin: 'Back to login',
      alreadyHaveToken: 'Already have a token?',
      resetPasswordHere: 'Reset password here',
      newPasswordTitle: 'New Password',
      newPasswordDesc: 'Create a new password of at least 8 characters (letters and numbers).',
      tokenPlaceholder: 'Token received by email',
      newPasswordPlaceholder: 'New password (min. 8 characters)',
      confirmPasswordPlaceholder: 'Confirm new password',
      saveNewPassword: 'Save New Password',
      saving: 'Saving...',
      fillNewPassword: 'Fill in the new password.',
      tokenRequired: 'Please enter the recovery token.',
      passwordResetSuccess: 'Password reset successfully!',
      passwordResetLoginPrompt: 'Password reset successfully! Sign in with your new password.',
      activeSession: 'Active Session',
      goToProfile: 'Go to Profile',
      signOut: 'Log Out',
      home: 'Home',
      close: 'Close',
      userRegisteredSuccess: 'User registered successfully! Redirecting...',
      registrationSuccessPrompt: 'Account created! Enter your password to sign in.',
      loggedInSuccess: 'Signed In Successfully',
      recoveryEmailSent: 'Password recovery email sent successfully! Check your inbox.',
      recoveryRequestFailed: 'Failed to request password recovery.',
      resetFailed: 'Failed to reset password. Token is invalid or expired.',
      apiAuthFailed: 'API authentication failed.',
      apiRegisterFailed: 'Failed to register the account.',
      socialUnavailable: 'Social login is unavailable in this environment. Use your email and password.',
    },
    footer: {
      terms: 'Terms', privacy: 'Privacy', contact: 'Contact', support: 'Support',
      rights: 'All rights reserved.',
    },
    modals: {
      orderComplete: 'Order complete!', purchaseAdded: 'Your purchased sounds were added to "My Kits" in your profile. Check your inbox for the files.',
      shoppingCart: 'Shopping cart', ready: 'assets ready', emptyCart: 'Your cart is empty. Add some packs in the Catalog.',
      grandTotal: 'Grand total', receiveLink: 'Receive download link at:', emailPlaceholder: 'e.g. producer@soniclab.com',
      checkout: 'Complete checkout', by: 'By', remove: 'Remove', acknowledged: 'Acknowledged',
    },
    player: {
      seek: 'Drag to seek', inCart: 'In cart', addFor: 'Add for', close: 'Close player',
      viewKit: 'View full kit', pause: 'Pause', play: 'Play', back10: 'Back 10 seconds',
      forward10: 'Forward 10 seconds', loopOn: 'Loop enabled', loopOff: 'Enable loop', toggleLoop: 'Toggle loop',
      mute: 'Mute', unmute: 'Unmute',
    },
    details: {
      back: 'Back to list', playing: '33 RPM PLAYING', clickToListen: 'Click to listen',
      listenPreview: 'Listen preview', pausePreview: 'Pause preview', royaltyFree: 'Royalty free',
      personalLicense: 'Personal license', demoPreview: 'Demo preview', contents: 'Contents breakdown',
      presets: 'Presets', totalFiles: 'Total files', noDescription: 'No description provided.',
      inCart: 'In cart', addToCart: 'Add to cart', buyNow: 'Buy now (Express)',
      by: 'By',
    },
    profile: {
      editProfile: 'Edit profile', myKits: 'My Kits', forSale: 'For sale', settings: 'Settings',
      purchased: 'Purchased kits and licenses', lifetime: 'Lifetime royalty-free downloads',
      noPurchases: 'You have not purchased any products yet.', licenseNotice: 'Licenses are registered automatically after checkout.',
      downloadZip: 'Download ZIP', activeListings: 'Active listings', listingsSubtitle: 'Your uploaded catalog and preset expansions',
      noListings: "You don't have any items for sale yet.", sellNotice: 'Click "Sell" in the menu above to publish your first kit.',
      active: 'Active', files: 'Files', accountPreferences: 'Account preferences',
      themeAppearance: 'Theme appearance', themeDescription: 'Switch between light and dark mode. Your preference is saved automatically in your browser.',
      darkActive: 'Dark mode active', lightActive: 'Light mode active', lightMode: 'Light mode', darkMode: 'Dark mode',
      emailNotifications: 'Email notifications', emailNotificationsDesc: 'Receive an email whenever someone purchases or comments on one of your packs.',
      twoFactor: 'Two-factor authentication (2FA)', twoFactorDesc: 'Require a second factor to protect your library and payouts.',
      payoutCurrency: 'Default payout currency', payoutDescription: 'Conversions use the current sandbox exchange rate during payout checks.',
      imageTooLarge: 'Image size must be smaller than 2MB.',
      imageFile: 'Please drop an image file (PNG/JPG).',
      newPhoto: 'New profile photo prepared. Click "Save Info" to apply.',
      nameRequired: 'Please enter a display name.',
      changesSaved: 'Profile changes saved successfully.',
      extracting: 'Extracting audio tracks',
      downloaded: 'Download complete',
      newDisplayName: 'New display name',
      location: 'Location',
      bioSummary: 'Bio summary',
      saveInfo: 'Save info',
      cancel: 'Cancel',
      avatarUploadHint: 'Click or drop an image to upload a new avatar',
      deactivateKit: 'Deactivate kit',
      deactivateConfirm: 'Do you want to deactivate this SoundKit?',
      deactivatedSuccess: 'SoundKit deactivated successfully.',
    },
    sell: {
      title: 'Publish SoundKit', subtitle: 'Upload your sample packs, drum kits or presets to the platform catalog.',
      visitorWarning: 'You are in visitor mode. Sign in to associate this SoundKit with your producer profile.',
      loginOrRegister: 'Sign in / Register', publishedTitle: 'SoundKit published successfully!',
      publishedDesc: 'was registered and is now available in the catalog and your profile.',
      viewCatalog: 'View catalog', myKits: 'My Kits (Profile)', publishAnother: 'Publish another kit',
      metadata: 'Metadata', kitTitle: 'Kit title', titlePlaceholder: 'e.g. TR-808 Analog Stems',
      category: 'Category', drumKit: 'Drum Kit', samplePack: 'Sample Pack', serumBank: 'Serum Bank', midiKit: 'MIDI Kit',
      price: 'Price (USD)', description: 'Description',
      descriptionPlaceholder: 'Describe sonic characteristics, synthesizers, contents and compatible formats...',
      assets: 'Assets', coverImage: 'Cover image', preview: 'Preview', changeArtwork: 'Change artwork',
      dropCover: 'Drag & drop cover art or', browseFiles: 'browse local files', coverHint: '1000x1000px JPG/PNG recommended',
      audioDemo: 'Audio demo (WAV/MP3/FLAC)', noAudioChosen: 'No audio chosen', pause: 'Pause', listen: 'Listen',
      browse: 'Browse', mainZip: 'Main file (ZIP package)', autoBreakdown: 'Auto-breakdown active',
      noFileSelected: 'No file selected (.zip)', browseZip: 'Browse ZIP', readingZip: 'Reading folders inside the ZIP file...',
      identifiedFolders: 'Folders identified in ZIP', contents: 'Contents breakdown',
      totalFiles: 'Total files', resetDefault: 'Reset default',
      contentsDesc: 'Customize the components and quantities in this SoundKit. This information appears on the details page.',
      autoSync: 'Automatic sync', removeItem: 'Remove item', addComponent: 'Add component to SoundKit',
      loginRequired: 'Sign in before publishing a SoundKit.',
      requiredFields: 'Fill in the required fields: title, price and description.',
      zipReadError: 'Could not read the folders inside the ZIP file. Adjust the values manually below.',
      activeTags: 'Active selected tags',
      customTagPlaceholder: 'Type a custom tag (e.g. ACID, GLITCH)...',
      addTag: 'Add tag',
      resetBreakdownHint: 'Restore suggested components for this category',
      componentPlaceholder: 'Component name (e.g. 808s, Kicks, Serum Leads...)',
      quantity: 'Qty',
      cancelDraft: 'Cancel draft',
      taxonomy: 'Tags and organization',
      addCustomTags: 'Add custom tags',
      suggestedTags: 'Suggested tags (click to select)',
      publishLoading: 'Publishing...',
      publishFailed: 'Failed to publish the kit to the server.',
      progressStarting: 'Starting upload to the server...',
      progressCover: '1/4: Uploading cover image...',
      progressDemo: '2/4: Uploading demo audio and processing waveform...',
      progressPackage: '3/4: Uploading ZIP package...',
      progressSaving: '4/4: Saving the SoundKit to the database...',
      foldersDetected: '✓ {count} folder(s) detected in ZIP: {summary} • Total: {total} files',
      filesDetected: '✓ {count} file(s) detected in ZIP.',
      publishKitButton: 'Publish Kit',
    },
    app: {
      renderErrorTitle: 'Something went wrong rendering this area', unexpectedError: 'An unexpected error occurred.',
      reload: 'Reload view', catalogLoadWarning: 'Failed to load SoundKits from the server:',
      signedIn: 'Signed in successfully', loggedOut: 'Session ended. You are in visitor mode.',
      accountCreatedLogin: 'Account created successfully! Sign in with your email and password.',
      accountCreatedContinue: 'Account created successfully! Sign in to continue.',
      noKitSelected: 'No SoundKit selected', publishPrompt: 'Publish your own kits to view and preview them here.',
      publishFirst: 'Publish first kit',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = 'sonic_lab_language';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === 'pt' || saved === 'en') {
        return saved;
      }
      // System language check
      if (typeof navigator !== 'undefined' && navigator.language) {
        if (navigator.language.toLowerCase().startsWith('pt')) {
          return 'pt';
        }
      }
    } catch {
      // ignore
    }
    return 'pt';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'pt' ? 'en' : 'pt');
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
