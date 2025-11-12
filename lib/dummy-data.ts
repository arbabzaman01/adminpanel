// Dummy data for the admin panel
// This file contains all sample data used across the application

export const dummyProducts = [
  {
    id: 1,
    name: "Laptop Pro",
    price: 1200,
    installment: 200,
    category: "Electronics",
    image: "/modern-laptop-workspace.png",
    addedAt: new Date("2025-11-08T10:30:00"),
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 150,
    installment: 25,
    category: "Audio",
    image: "/diverse-people-listening-headphones.png",
    addedAt: new Date("2025-11-07T14:15:00"),
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 300,
    installment: 50,
    category: "Wearables",
    image: "/modern-smartwatch.png",
    addedAt: new Date("2025-11-06T09:45:00"),
  },
  {
    id: 4,
    name: "USB-C Cable",
    price: 20,
    installment: 5,
    category: "Accessories",
    image: "/tangled-cables.png",
    addedAt: new Date("2025-11-05T16:20:00"),
  },
]

export const dummyPlans = [
  {
    id: 1,
    duration: 3,
    months: "3 Months",
    interestRate: 0,
    description: "Pay in 3 installments",
  },
  {
    id: 2,
    duration: 6,
    months: "6 Months",
    interestRate: 2.5,
    description: "Pay in 6 equal installments",
  },
  {
    id: 3,
    duration: 12,
    months: "12 Months",
    interestRate: 5,
    description: "Pay in 12 equal installments",
  },
]

export const dummyCarts = [
  {
    id: 1,
    user: "Guest #12345",
    products: ["Laptop Pro", "USB-C Cable"],
    total: 1220,
    plan: "6 Months @ 2.5%",
    addedAt: new Date("2025-11-08T14:30:00"),
  },
  {
    id: 2,
    user: "ahmed@example.com",
    products: ["Smart Watch", "Wireless Headphones"],
    total: 450,
    plan: "3 Months @ 0%",
    addedAt: new Date("2025-11-08T10:15:00"),
  },
  {
    id: 3,
    user: "Guest #54321",
    products: ["Laptop Pro"],
    total: 1200,
    plan: "12 Months @ 5%",
    addedAt: new Date("2025-11-07T16:45:00"),
  },
  {
    id: 4,
    user: "sara@example.com",
    products: ["Wireless Headphones", "USB-C Cable"],
    total: 170,
    plan: "3 Months @ 0%",
    addedAt: new Date("2025-11-06T09:20:00"),
  },
]

export const dummyQueries = [
  {
    id: 1,
    name: "Ahmed Hassan",
    email: "ahmed@example.com",
    message: "What are the installment options for the Laptop Pro?",
    productRef: "Laptop Pro",
    submittedAt: new Date("2025-11-08T13:20:00"),
  },
  {
    id: 2,
    name: "Fatima Ali",
    email: "fatima@example.com",
    message: "Can I return an item within 30 days?",
    productRef: "Smart Watch",
    submittedAt: new Date("2025-11-08T11:45:00"),
  },
  {
    id: 3,
    name: "Mohammed Khan",
    email: "mkhan@example.com",
    message: "Do you offer free shipping?",
    productRef: null,
    submittedAt: new Date("2025-11-07T15:30:00"),
  },
  {
    id: 4,
    name: "Layla Rashid",
    email: "layla@example.com",
    message: "When will the new headphone model be in stock?",
    productRef: "Wireless Headphones",
    submittedAt: new Date("2025-11-06T10:00:00"),
  },
]

export const dummyBranches = [
  {
    id: 1,
    name: "Downtown Branch",
    address: "123 Main Street, City Center",
    phone: "+966-1-234-5678",
    mapLink: "https://maps.google.com",
  },
  {
    id: 2,
    name: "Mall Branch",
    address: "456 Shopping Mall, 2nd Floor",
    phone: "+966-1-987-6543",
    mapLink: "https://maps.google.com",
  },
  {
    id: 3,
    name: "Airport Branch",
    address: "Terminal 1, Arrivals Level",
    phone: "+966-1-555-1234",
    mapLink: "https://maps.google.com",
  },
  {
    id: 4,
    name: "Tech Park Branch",
    address: "789 Innovation Drive, Suite 100",
    phone: "+966-1-666-7890",
    mapLink: "https://maps.google.com",
  },
  {
    id: 5,
    name: "University Branch",
    address: "Building A, University Campus",
    phone: "+966-1-777-8901",
    mapLink: "https://maps.google.com",
  },
]

export const dashboardStats = {
  totalProducts: 156,
  activeCarts: 24,
  openQueries: 8,
  activeBranches: 5,
  chartData: [
    { name: "Jan", value: 400 },
    { name: "Feb", value: 300 },
    { name: "Mar", value: 500 },
    { name: "Apr", value: 450 },
    { name: "May", value: 600 },
    { name: "Jun", value: 550 },
  ],
}
