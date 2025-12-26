
export const ptBR = {
  // Login Page
  login: {
    title: 'Gestor PetShop',
    subtitle: 'Acesse sua conta',
    emailPlaceholder: 'Endereço de e-mail',
    passwordPlaceholder: 'Senha',
    signInButton: 'Entrar',
    demoCredentials: 'Use',
    and: 'e',
    password: 'senha',
    invalidCredentialsError: 'Credenciais inválidas. Por favor, tente novamente.',
  },

  // Sidebar
  sidebar: {
    dashboard: 'Dashboard',
    clients: 'Clientes',
    schedule: 'Agenda',
    inventory: 'Estoque',
    reports: 'Relatórios',
  },

  // Header
  header: {
    logout: 'Sair',
  },

  // Dashboard
  dashboard: {
    totalClients: 'Total de Clientes',
    todaysAppointments: 'Consultas Hoje',
    lowStockItems: 'Itens com Estoque Baixo',
    todaysRevenue: 'Receita de Hoje',
    todaysSchedule: 'Agenda do Dia',
    noAppointments: 'Nenhuma consulta agendada para hoje.',
    enjoyDay: 'Aproveite o dia tranquilo!',
  },

  // Clients
  clients: {
    title: 'Gestão de Clientes',
    addNewClient: 'Adicionar Novo Cliente',
    table: {
      name: 'Nome',
      contact: 'Contato',
      pets: 'Pets',
      actions: 'Ações',
    },
    viewDetails: 'Ver Detalhes',
    detailsModal: {
      title: 'Detalhes do Cliente:',
      phone: 'Telefone:',
      email: 'E-mail:',
      address: 'Endereço:',
      pets: 'Pets',
      petTable: {
        name: 'Nome',
        species: 'Espécie',
        breed: 'Raça',
        age: 'Idade',
      },
      notes: 'Observações:',
      close: 'Fechar',
    },
    addModal: {
      title: 'Adicionar Novo Cliente',
      name: 'Nome',
      phone: 'Telefone',
      email: 'E-mail',
      address: 'Endereço',
      pets: 'Pets',
      petName: 'Nome do Pet',
      species: 'Espécie',
      breed: 'Raça',
      age: 'Idade',
      notes: 'Observações',
      dog: 'Cachorro',
      cat: 'Gato',
      bird: 'Pássaro',
      other: 'Outro',
      addAnotherPet: 'Adicionar Outro Pet',
      cancel: 'Cancelar',
      save: 'Salvar Cliente',
    },
  },

  // Schedule
  schedule: {
    title: 'Agenda de Hoje',
    newAppointment: 'Nova Consulta',
    time: 'Hora',
    appointments: 'Consultas',
    modal: {
      title: 'Nova Consulta',
      client: 'Cliente',
      selectClient: 'Selecione o Cliente',
      pet: 'Pet',
      selectPet: 'Selecione o Pet',
      service: 'Serviço',
      date: 'Data',
      time: 'Hora',
      cost: 'Custo (R$)',
      notes: 'Observações',
      cancel: 'Cancelar',
      save: 'Salvar Consulta',
      services: {
        consultation: 'Consulta',
        vaccination: 'Vacinação',
        grooming: 'Tosa',
        bathTidy: 'Banho e Tosa Higiênica',
      },
    },
  },

  // Inventory
  inventory: {
    title: 'Estoque',
    addNewItem: 'Adicionar Novo Item',
    table: {
      productName: 'Nome do Produto',
      category: 'Categoria',
      quantity: 'Quantidade',
      price: 'Preço',
      status: 'Status',
      actions: 'Ações',
    },
    status: {
      lowStock: 'Estoque Baixo',
      inStock: 'Em Estoque',
    },
    edit: 'Editar',
    modal: {
      title: 'Adicionar Novo Item ao Estoque',
      productName: 'Nome do Produto',
      category: 'Categoria',
      quantity: 'Quantidade',
      reorderLevel: 'Nível de Reposição',
      price: 'Preço (R$)',
      cancel: 'Cancelar',
      save: 'Salvar Item',
      categories: {
        vaccine: 'Vacina',
        medication: 'Medicamento',
        food: 'Ração',
        accessory: 'Acessório',
      },
    },
  },

  // Reports
  reports: {
    title: 'Relatórios',
    generateTitle: 'Gerar Relatório',
    generateSubtitle: 'Selecione um período para gerar um resumo financeiro.',
    daily: 'Diário',
    monthly: 'Mensal',
    annual: 'Anual',
    report: 'Relatório',
    totalRevenue: 'Receita Total',
    totalExpenses: 'Despesas Totais (Est.)',
    netProfit: 'Lucro Líquido',
    totalAppointments: 'Total de Consultas',
    appointmentDetails: 'Detalhes das Consultas',
    table: {
      date: 'Data',
      client: 'Cliente',
      service: 'Serviço',
      amount: 'Valor',
    },
    noData: 'Nenhum dado disponível para este período.',
    selectReport: 'Selecione um tipo de relatório para ver os dados.',
  },
};
