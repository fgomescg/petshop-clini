
export const en = {
  // Login Page
  login: {
    title: 'PetShop Manager',
    subtitle: 'Sign in to your account',
    emailPlaceholder: 'Email address',
    passwordPlaceholder: 'Password',
    signInButton: 'Sign in',
    demoCredentials: 'Use',
    and: 'and',
    password: 'password',
    invalidCredentialsError: 'Invalid credentials. Please try again.',
  },

  // Sidebar
  sidebar: {
    dashboard: 'Dashboard',
    clients: 'Clients',
    schedule: 'Schedule',
    inventory: 'Inventory',
    reports: 'Reports',
  },

  // Header
  header: {
    logout: 'Logout',
  },

  // Dashboard
  dashboard: {
    totalClients: 'Total Clients',
    todaysAppointments: 'Today\'s Appointments',
    lowStockItems: 'Low Stock Items',
    todaysRevenue: 'Today\'s Revenue',
    todaysSchedule: 'Today\'s Schedule',
    noAppointments: 'No appointments scheduled for today.',
    enjoyDay: 'Enjoy the quiet day!',
  },

  // Clients
  clients: {
    title: 'Client Management',
    addNewClient: 'Add New Client',
    table: {
      name: 'Name',
      contact: 'Contact',
      pets: 'Pets',
      actions: 'Actions',
    },
    viewDetails: 'View Details',
    detailsModal: {
      title: 'Client Details:',
      phone: 'Phone:',
      email: 'Email:',
      address: 'Address:',
      pets: 'Pets',
      petTable: {
        name: 'Name',
        species: 'Species',
        breed: 'Breed',
        age: 'Age',
      },
      notes: 'Notes:',
      close: 'Close',
    },
    addModal: {
      title: 'Add New Client',
      name: 'Name',
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      pets: 'Pets',
      petName: 'Pet Name',
      species: 'Species',
      breed: 'Breed',
      age: 'Age',
      notes: 'Notes',
      dog: 'Dog',
      cat: 'Cat',
      bird: 'Bird',
      other: 'Other',
      addAnotherPet: 'Add Another Pet',
      cancel: 'Cancel',
      save: 'Save Client',
    },
  },

  // Schedule
  schedule: {
    title: 'Today\'s Schedule',
    newAppointment: 'New Appointment',
    time: 'Time',
    appointments: 'Appointments',
    modal: {
      title: 'New Appointment',
      client: 'Client',
      selectClient: 'Select Client',
      pet: 'Pet',
      selectPet: 'Select Pet',
      service: 'Service',
      date: 'Date',
      time: 'Time',
      cost: 'Cost ($)',
      notes: 'Notes',
      cancel: 'Cancel',
      save: 'Save Appointment',
      services: {
        consultation: 'Consultation',
        vaccination: 'Vaccination',
        grooming: 'Grooming',
        bathTidy: 'Bath & Tidy',
      },
    },
  },

  // Inventory
  inventory: {
    title: 'Inventory',
    addNewItem: 'Add New Item',
    table: {
      productName: 'Product Name',
      category: 'Category',
      quantity: 'Quantity',
      price: 'Price',
      status: 'Status',
      actions: 'Actions',
    },
    status: {
      lowStock: 'Low Stock',
      inStock: 'In Stock',
    },
    edit: 'Edit',
    modal: {
      title: 'Add New Inventory Item',
      productName: 'Product Name',
      category: 'Category',
      quantity: 'Quantity',
      reorderLevel: 'Reorder Level',
      price: 'Price ($)',
      cancel: 'Cancel',
      save: 'Save Item',
      categories: {
        vaccine: 'Vaccine',
        medication: 'Medication',
        food: 'Food',
        accessory: 'Accessory',
      },
    },
  },

  // Reports
  reports: {
    title: 'Reports',
    generateTitle: 'Generate Report',
    generateSubtitle: 'Select a time period to generate a financial summary.',
    daily: 'Daily',
    monthly: 'Monthly',
    annual: 'Annual',
    report: 'Report',
    totalRevenue: 'Total Revenue',
    totalExpenses: 'Total Expenses (Est.)',
    netProfit: 'Net Profit',
    totalAppointments: 'Total Appointments',
    appointmentDetails: 'Appointment Details',
    table: {
      date: 'Date',
      client: 'Client',
      service: 'Service',
      amount: 'Amount',
    },
    noData: 'No data available for this period.',
    selectReport: 'Select a report type to view data.',
  },
};
