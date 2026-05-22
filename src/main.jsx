import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BadgeCheck,
  BookOpen,
  Boxes,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  CreditCard,
  Database,
  FileText,
  Filter,
  Gauge,
  Grid2X2,
  History,
  IdCard,
  Layers3,
  Library,
  MapPin,
  PackagePlus,
  Pencil,
  Plus,
  ReceiptText,
  ScanLine,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Trash2,
  UserRound,
  UsersRound,
  WalletCards,
  X,
} from "lucide-react";
import "./styles.css";

const navItems = [
  { key: "transaction", label: "Transaction", icon: WalletCards },
  { key: "invoice", label: "Invoice", icon: ReceiptText },
  { key: "inventory", label: "Inventory", icon: Boxes },
  { key: "transaction-history", label: "Transaction History", icon: History },
  { key: "store-desk", label: "Store Desk", icon: Store },
  { key: "collector-network", label: "Collector Network", icon: UsersRound },
  { key: "sales-events", label: "Sales/Events", icon: Tag },
  { key: "settings", label: "Settings", icon: Database },
];

const pageTitles = {
  transaction: "Transaction",
  invoice: "Invoice",
  inventory: "Inventory",
  "transaction-history": "Transaction History",
  "store-desk": "Store Desk",
  "collector-network": "Collector Network",
  "sales-events": "Sales/Events",
  settings: "Settings",
};

const catalogItems = [
  {
    id: "cat-001",
    title: "Amazing Spider-Man #300",
    category: "Comics",
    edition: "First Venom Appearance",
    variant: "Newsstand",
    grade: "VF/NM",
    market: 640,
    demand: "High",
    image:
      "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=720&q=80",
  },
  {
    id: "cat-002",
    title: "Charizard Holo",
    category: "Cards",
    edition: "Base Set Unlimited",
    variant: "1999 English",
    grade: "LP",
    market: 390,
    demand: "Very high",
    image:
      "https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?auto=format&fit=crop&w=720&q=80",
  },
  {
    id: "cat-003",
    title: "The Legend of Zelda",
    category: "Games",
    edition: "NES Cartridge",
    variant: "Gold Cart",
    grade: "Good",
    market: 92,
    demand: "Steady",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=720&q=80",
  },
  {
    id: "cat-004",
    title: "Blade Runner",
    category: "Movies",
    edition: "Criterion LaserDisc",
    variant: "CAV Edition",
    grade: "Excellent",
    market: 74,
    demand: "Niche",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=720&q=80",
  },
];

const initialInventory = [
  {
    sku: "CH-10041",
    title: "Amazing Spider-Man #300",
    status: "In stock",
    qty: 1,
    price: 699,
    cost: 420,
    condition: "VF/NM",
    location: "Wall Case A",
    source: "Buy transaction",
    notes: "1st print. Verified graded copy — spine shows minimal wear.",
  },
  {
    sku: "CH-10042",
    title: "Charizard Holo",
    status: "Hold",
    qty: 2,
    price: 425,
    cost: 280,
    condition: "LP",
    location: "Card Vault",
    source: "Trade-in",
    notes: "Two copies from same trade. Hold pending collector callback.",
  },
  {
    sku: "CH-10043",
    title: "Sealed VHS Mystery Lot",
    status: "Needs catalog",
    qty: 1,
    price: 120,
    cost: 55,
    condition: "Mixed",
    location: "Back Room",
    notes: "",
    source: "Quick add",
  },
];

const initialSavedInvoices = [
  {
    id: "TXN-20260506-1001",
    createdAt: "2026-05-06T10:15:00.000Z",
    actionType: "saved",
    mode: "Standard",
    paymentMethod: "Cash",
    expiresAt: "2026-05-10",
    customer: {
      name: "Demo Collector",
      phone: "555-0101",
      idNumber: "ID-44219",
      notes: "Seed invoice for quick testing.",
    },
    totals: {
      totalIn: 40,
      totalOut: 115,
      balance: 75,
    },
    items: [
      {
        id: "seed-1",
        name: "Xbox Controller",
        direction: "IN",
        condition: "LP",
        price: 40,
      },
      {
        id: "seed-2",
        name: "Charizard Holo",
        direction: "OUT",
        condition: "NM",
        price: 115,
      },
    ],
  },
  {
    id: "TXN-20260505-1002",
    createdAt: "2026-05-05T14:42:00.000Z",
    actionType: "saved",
    mode: "Pure Sell",
    paymentMethod: "Card",
    expiresAt: "2026-05-06",
    customer: {
      name: "Avery Miles",
      phone: "555-0177",
      idNumber: "",
      notes: "Quick sell-only invoice.",
    },
    totals: {
      totalIn: 0,
      totalOut: 220,
      balance: 220,
    },
    items: [
      {
        id: "seed-3",
        name: "PS5 Console",
        direction: "OUT",
        condition: "NM",
        price: 220,
      },
    ],
  },
  {
    id: "TXN-20260504-1003",
    createdAt: "2026-05-04T09:05:00.000Z",
    actionType: "saved",
    mode: "Standard",
    paymentMethod: "Store Credit",
    expiresAt: "2026-05-03",
    customer: {
      name: "Jordan Bell",
      phone: "555-0133",
      idNumber: "ID-73002",
      notes: "Trade-heavy test invoice.",
    },
    totals: {
      totalIn: 180,
      totalOut: 95,
      balance: -85,
    },
    items: [
      {
        id: "seed-4",
        name: "Charizard Holo",
        direction: "IN",
        condition: "LP",
        price: 180,
      },
      {
        id: "seed-5",
        name: "Xbox Controller",
        direction: "OUT",
        condition: "LP",
        price: 95,
      },
    ],
  },
];

const transactionSteps = [
  { label: "Choose flow", detail: "Buy from customer or sell to customer", active: true },
  { label: "Attach customer", detail: "Name, ID, contact and compliance notes", active: true },
  { label: "Add items", detail: "Catalog search, inventory search or quick scan", active: true },
  { label: "Complete receipt", detail: "Payment, payout and permanent history", active: false },
];

const collectors = [
  { name: "Maya Chen", focus: "Bronze Age comics", owned: 184, watching: 12 },
  { name: "Noah Tremblay", focus: "Pokemon slabs", owned: 72, watching: 21 },
  { name: "Ari Singh", focus: "Retro games", owned: 139, watching: 9 },
];

const locationBuckets = ["Downtown", "West End", "Northside", "Riverside"];

const seedNetworkRequests = [
  {
    requestId: "req-seed-001",
    clientName: "Maya Chen",
    requestType: "buy-from-store",
    itemName: "Amazing Spider-Man #300",
    category: "Comics",
    conditionPreference: "VF/NM",
    targetPrice: 700,
    locationBucket: "Downtown",
    createdAt: "2026-05-12T13:20:00.000Z",
    urgency: "High",
    notes: "Ready to buy this week if available.",
    sourceLabel: "Network request",
  },
  {
    requestId: "req-seed-002",
    clientName: "Noah Tremblay",
    requestType: "buy-from-store",
    itemName: "Charizard Holo",
    category: "Cards",
    conditionPreference: "LP",
    targetPrice: 420,
    locationBucket: "Downtown",
    createdAt: "2026-05-11T18:02:00.000Z",
    urgency: "Medium",
    notes: "Prefers local pickup.",
    sourceLabel: "Network request",
  },
  {
    requestId: "req-seed-003",
    clientName: "Ari Singh",
    requestType: "sell-to-store",
    itemName: "Pokemon Red Version",
    category: "Games",
    conditionPreference: "VG",
    targetPrice: 70,
    locationBucket: "West End",
    createdAt: "2026-05-10T09:44:00.000Z",
    urgency: "Low",
    notes: "Can bring item by after work.",
    sourceLabel: "Network request",
  },
  {
    requestId: "req-seed-004",
    clientName: "Leah Walters",
    requestType: "sell-to-store",
    itemName: "Sealed VHS Mystery Lot",
    category: "Movies",
    conditionPreference: "Sealed",
    targetPrice: 95,
    locationBucket: "Downtown",
    createdAt: "2026-05-13T11:10:00.000Z",
    urgency: "Medium",
    notes: "Has photos and distributor batch details.",
    sourceLabel: "Network request",
  },
];

const seedSalesEvents = [
  {
    eventId: "evt-001",
    name: "Downtown Card Weekend",
    startDate: "2026-05-10",
    endDate: "2026-05-16",
    status: "Active",
    locationBucket: "Downtown",
    categoryFocus: "Cards",
    promoTag: "Trade bonus +10%",
    notes: "Push sealed and slabbed card inventory.",
  },
  {
    eventId: "evt-002",
    name: "Summer Comic Run",
    startDate: "2026-05-20",
    endDate: "2026-05-27",
    status: "Upcoming",
    locationBucket: "Downtown",
    categoryFocus: "Comics",
    promoTag: "Bundle 3 get 1",
    notes: "Spotlight keys and graded wall books.",
  },
  {
    eventId: "evt-003",
    name: "Retro Media Flashback",
    startDate: "2026-04-28",
    endDate: "2026-05-04",
    status: "Past",
    locationBucket: "West End",
    categoryFocus: "Movies",
    promoTag: "Weekend markdown",
    notes: "Clear shelf overflow and test niche demand.",
  },
];

const searchableCatalog = [
  {
    sku: "CAT-1001",
    name: "Pokemon Red Version",
    price: 85,
    condition: "VG",
    direction: "OUT",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=300&q=80",
  },
  {
    sku: "CAT-1002",
    name: "Super Mario Kart SNES",
    price: 72,
    condition: "LP",
    direction: "OUT",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=300&q=80",
  },
  {
    sku: "CAT-1003",
    name: "Charizard Holo",
    price: 220,
    condition: "NM",
    direction: "IN",
    image: "https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?auto=format&fit=crop&w=300&q=80",
  },
  {
    sku: "CAT-1004",
    name: "Xbox Elite Controller",
    price: 95,
    condition: "LP",
    direction: "IN",
    image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=300&q=80",
  },
  {
    sku: "CAT-1005",
    name: "PS5 Console",
    price: 500,
    condition: "NM",
    direction: "OUT",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=300&q=80",
  },
  {
    sku: "CAT-1006",
    name: "Amazing Spider-Man #300",
    price: 640,
    condition: "VF/NM",
    direction: "OUT",
    image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=300&q=80",
  },
];

const gradedScale = [
  {
    score: "10",
    label: "Gem Mint",
    description: "The highest grade assigned. The collectible must have no evidence of any manufacturing or handling defects.",
  },
  {
    score: "9.9",
    label: "Mint",
    description: "The collectible is nearly indistinguishable from a 10.0 but will have a very minor manufacturing defect. It will not have any evidence of handling defects.",
  },
  {
    score: "9.8",
    label: "NM/M",
    description: "A nearly perfect collectible with negligible handling or manufacturing defects.",
  },
  { score: "9.6", label: "NM+", description: "A very well-preserved collectible with several minor manufacturing or handling defects." },
  { score: "9.4", label: "NM", description: "A very well-preserved collectible with minor wear and small manufacturing or handling defects." },
  { score: "9.2", label: "NM-", description: "A very well-preserved collectible with some wear and small manufacturing or handling defects." },
  { score: "9.0", label: "VF/NM", description: "A very well-preserved collectible with good eye appeal. There will be a number of minor handling and/or manufacturing defects." },
  { score: "8.5", label: "VF+", description: "An attractive collectible with a moderate defect or a number of small defects." },
  { score: "8.0", label: "VF", description: "An attractive collectible with a moderate defect or an accumulation of small defects." },
  { score: "7.5", label: "VF-", description: "An above-average collectible with a moderate defect or an accumulation of small defects." },
  { score: "7.0", label: "FN/VF", description: "An above-average collectible with a major defect or an accumulation of small defects." },
  { score: "6.5", label: "FN+", description: "An above-average collectible with a major defect and some smaller defects, or a significant accumulation of small defects." },
  { score: "6.0", label: "FN", description: "A slightly above-average collectible with a major defect and some smaller defects, or a significant accumulation of small defects." },
  { score: "5.5", label: "FN-", description: "A slightly above-average collectible with several moderate defects." },
  { score: "5.0", label: "VG/FN", description: "An average collectible with several moderate defects." },
  { score: "4.5", label: "VG+", description: "A slightly below-average collectible with multiple moderate defects." },
  { score: "4.0", label: "VG", description: "A below-average collectible with multiple moderate defects." },
  { score: "3.5", label: "VG-", description: "A below-average collectible with several major defects or an accumulation of multiple moderate defects." },
  { score: "3.0", label: "G/VG", description: "A collectible that shows significant evidence of handling with several moderate-to-major defects." },
  { score: "2.5", label: "G+", description: "A collectible that shows extensive evidence of handling with multiple moderate-to-major defects." },
  { score: "2.0", label: "G", description: "A collectible that shows extensive evidence of handling with numerous moderate-to-major defects." },
  { score: "1.8", label: "G-", description: "A collectible that shows extensive evidence of handling with numerous major defects." },
  { score: "1.5", label: "Fa/G", description: "A collectible that shows extensive evidence of handling with a heavy accumulation of major defects." },
  { score: "1.0", label: "Fa", description: "A very poorly handled collectible with a heavy accumulation of major defects." },
  { score: "0.5", label: "Poor", description: "A heavily defaced collectible with a number major defects. Some pieces will also be missing." },
];

const catalogFinderDetailsBySku = {
  "CAT-1001": {
    description: "Classic Game Boy title where players collect badges and complete a Kanto region run.",
    category: "Games",
    subcategory: "Nintendo",
    franchise: "Pokemon",
    brandPublisher: "Nintendo",
    releaseYear: 1998,
    platformFormat: "Game Boy Cartridge",
    series: "Pokemon",
    setNumber: "DMG-APAE-USA",
    pieceCount: "-",
    figCount: "-",
    edition: "First run",
    upc: "045496730307",
  },
  "CAT-1002": {
    description: "Kart racer that pairs iconic Nintendo characters with multiplayer party gameplay.",
    category: "Games",
    subcategory: "Nintendo",
    franchise: "Mario",
    brandPublisher: "Nintendo",
    releaseYear: 1992,
    platformFormat: "SNES Cartridge",
    series: "Super Mario",
    setNumber: "SNS-MK-USA",
    pieceCount: "-",
    figCount: "-",
    edition: "Standard",
    upc: "045496830236",
  },
  "CAT-1003": {
    description: "Iconic Base Set card with strong collector demand across graded and raw markets.",
    category: "Cards",
    subcategory: "Trading Card",
    franchise: "Pokemon",
    brandPublisher: "Wizards of the Coast",
    releaseYear: 1999,
    platformFormat: "Trading Card",
    series: "Base Set",
    setNumber: "4/102",
    pieceCount: "-",
    figCount: "-",
    edition: "Unlimited",
    upc: "-",
  },
  "CAT-1004": {
    description: "Premium controller model with adjustable triggers and swappable thumbsticks.",
    category: "Games",
    subcategory: "Accessory",
    franchise: "Xbox",
    brandPublisher: "Microsoft",
    releaseYear: 2021,
    platformFormat: "Console Accessory",
    series: "Xbox Elite",
    setNumber: "Core",
    pieceCount: "-",
    figCount: "-",
    edition: "Series 2",
    upc: "889842614349",
  },
  "CAT-1005": {
    description: "Current-generation console with strong resale activity for complete-in-box units.",
    category: "Games",
    subcategory: "Console",
    franchise: "PlayStation",
    brandPublisher: "Sony",
    releaseYear: 2020,
    platformFormat: "Home Console",
    series: "PlayStation",
    setNumber: "CFI-1215A",
    pieceCount: "-",
    figCount: "-",
    edition: "Disc",
    upc: "711719541028",
  },
  "CAT-1006": {
    description: "Key Bronze Age comic known for introducing Venom in early continuity.",
    category: "Comics",
    subcategory: "Superhero",
    franchise: "Spider-Man",
    brandPublisher: "Marvel",
    releaseYear: 1988,
    platformFormat: "Comic Book",
    series: "Amazing Spider-Man",
    setNumber: "#300",
    pieceCount: "-",
    figCount: "-",
    edition: "Direct/Newsstand",
    upc: "071486024260",
  },
};

function buildCatalogFinderRecord(item) {
  const details = catalogFinderDetailsBySku[item.sku] || {};
  return {
    ...item,
    category: details.category || inferCategoryFromName(item.name),
    subcategory: details.subcategory || "Collectible",
    franchise: details.franchise || "General",
    brandPublisher: details.brandPublisher || "Unknown",
    releaseYear: details.releaseYear || new Date().getFullYear(),
    platformFormat: details.platformFormat || "-",
    series: details.series || "General",
    setNumber: details.setNumber || "-",
    pieceCount: details.pieceCount || "-",
    figCount: details.figCount || "-",
    edition: details.edition || "-",
    upc: details.upc || "-",
    description: details.description || "No extended description available for this catalog listing.",
  };
}

function normalizeName(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatConditionLabel(value) {
  const labels = {
    NM: "Near Mint",
    LP: "Light Play",
    VG: "Very Good",
    G: "Good",
    Poor: "Poor",
    Sealed: "Sealed",
    "VF/NM": "Very Fine / Near Mint",
  };
  return labels[value] || value || "-";
}

function getConditionPriceMultiplier(condition) {
  const multipliers = {
    Sealed: 1.2,
    NM: 1,
    LP: 0.85,
    VG: 0.7,
    G: 0.55,
    Poor: 0.35,
  };
  return multipliers[condition] || 1;
}

function getConditionAdjustedPrice(basePrice, condition) {
  return Math.max(0, Math.round(basePrice * getConditionPriceMultiplier(condition)));
}

function getGradedPriceMultiplier(gradeScore) {
  const parsedScore = Number(gradeScore);
  if (!Number.isFinite(parsedScore)) {
    return 1;
  }
  return Math.max(0.2, Math.min(1.3, parsedScore / 9.4));
}

function getCatalogOfferPrice(basePrice, condition, isGraded, gradeScore) {
  if (isGraded) {
    return Math.max(0, Math.round(basePrice * getGradedPriceMultiplier(gradeScore)));
  }
  return Math.max(0, Math.round(basePrice * getConditionPriceMultiplier(condition)));
}

function isInvoiceExpired(expiresAt) {
  if (!expiresAt) {
    return false;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(`${expiresAt}T00:00:00`);
  return expiry.getTime() < today.getTime();
}

function formatInvoiceDate(expiresAt) {
  if (!expiresAt) {
    return "No expiry";
  }
  return new Date(`${expiresAt}T00:00:00`).toLocaleDateString();
}

function matchesInventoryFactors(item, data) {
  return (
    normalizeName(item.title) === normalizeName(data.title) &&
    item.condition === (data.condition || "") &&
    item.status === (data.status || "In stock") &&
    item.price === (Number(data.price) || 0) &&
    item.cost === (Number(data.cost) || 0) &&
    item.location === (data.location || "Intake") &&
    item.source === (data.source || "Catalog add")
  );
}

function inferCategoryFromName(itemName) {
  const normalized = normalizeName(itemName || "");
  const directCatalog = catalogItems.find((item) => normalizeName(item.title) === normalized);
  if (directCatalog) {
    return directCatalog.category;
  }

  const keywordRules = [
    { category: "Cards", words: ["charizard", "pokemon", "slab", "card"] },
    { category: "Comics", words: ["comic", "spider", "venom", "issue", "asm"] },
    { category: "Games", words: ["nes", "snes", "xbox", "playstation", "ps5", "nintendo", "game"] },
    { category: "Movies", words: ["vhs", "bluray", "dvd", "criterion", "laserdisc", "movie"] },
  ];

  const found = keywordRules.find((rule) => rule.words.some((word) => normalized.includes(word)));
  return found ? found.category : "Other";
}

function bucketFromCustomerName(name) {
  const source = name || "Guest";
  const hash = Array.from(source).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return locationBuckets[hash % locationBuckets.length];
}

function urgencyFromCreatedAt(createdAt) {
  const ageHours = (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60);
  if (ageHours <= 24) {
    return "High";
  }
  if (ageHours <= 72) {
    return "Medium";
  }
  return "Low";
}

function deriveEventStatus(startDate, endDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T23:59:59`);

  if (end < today) {
    return "Past";
  }
  if (start > today) {
    return "Upcoming";
  }
  return "Active";
}

function addDaysToDateString(days) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + Math.max(0, Number(days) || 0));
  return date.toISOString().slice(0, 10);
}

function createInventoryDefaultsDraft(inventoryDefaults) {
  return {
    title: "",
    qty: 1,
    condition: inventoryDefaults.condition || "New",
    status: "In stock",
    price: "",
    cost: "",
    location: inventoryDefaults.location || "Back Stock",
    source: "Supplier order",
    notes: "",
  };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function openPrintWindow(title, bodyMarkup) {
  if (typeof window === "undefined") {
    return;
  }

  const popup = window.open("", "_blank", "noopener,noreferrer,width=920,height=760");
  if (!popup) {
    window.print();
    return;
  }

  popup.document.write(`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(title)}</title>
    <style>
      :root { color-scheme: light; }
      body { font-family: Segoe UI, Arial, sans-serif; margin: 24px; color: #1f2937; }
      h1 { margin: 0 0 6px; font-size: 22px; }
      p { margin: 4px 0; }
      .meta { color: #4b5563; font-size: 13px; margin-bottom: 14px; }
      .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 14px 0; }
      .card { border: 1px solid #d1d5db; border-radius: 8px; padding: 10px; }
      .card strong { display: block; margin-bottom: 4px; font-size: 13px; color: #374151; }
      table { width: 100%; border-collapse: collapse; margin-top: 12px; }
      th, td { border: 1px solid #d1d5db; padding: 8px; text-align: left; font-size: 13px; }
      th { background: #f3f4f6; }
      .totals { margin-top: 14px; display: grid; gap: 4px; }
      .footer { margin-top: 16px; font-size: 12px; color: #6b7280; }
    </style>
  </head>
  <body>
    ${bodyMarkup}
  </body>
</html>`);
  popup.document.close();
  popup.focus();
  popup.print();
  popup.close();
}

function printTransactionRecord(record) {
  if (!record) {
    return;
  }

  const lineItems = record.items
    .map((item) => `
      <tr>
        <td>${escapeHtml(item.name)}</td>
        <td>${escapeHtml(item.direction)}</td>
        <td>${escapeHtml(item.condition || "-")}</td>
        <td>${escapeHtml(money(item.price))}</td>
      </tr>`)
    .join("");

  const markup = `
    <h1>Transaction Receipt</h1>
    <p class="meta">${escapeHtml(record.id)} | ${escapeHtml(new Date(record.createdAt).toLocaleString())}</p>
    <div class="grid">
      <div class="card">
        <strong>Customer</strong>
        <p>${escapeHtml(record.customer?.name || "Walk-in customer")}</p>
        <p>${escapeHtml(record.customer?.phone || "No phone")}</p>
        <p>${escapeHtml(record.customer?.idNumber || "No ID")}</p>
      </div>
      <div class="card">
        <strong>Transaction</strong>
        <p>Mode: ${escapeHtml(record.mode || "Standard")}</p>
        <p>Payment: ${escapeHtml(record.paymentMethod || "Not set")}</p>
        <p>Expiry: ${escapeHtml(formatInvoiceDate(record.expiresAt))}</p>
      </div>
    </div>
    <table>
      <thead>
        <tr><th>Item</th><th>Direction</th><th>Condition</th><th>Price</th></tr>
      </thead>
      <tbody>${lineItems}</tbody>
    </table>
    <div class="totals">
      <p>Total IN: <strong>${escapeHtml(money(record.totals?.totalIn || 0))}</strong></p>
      <p>Total OUT: <strong>${escapeHtml(money(record.totals?.totalOut || 0))}</strong></p>
      <p>Balance: <strong>${escapeHtml(money(record.totals?.balance || 0))}</strong></p>
    </div>
    <p class="footer">Generated by CollectorsHub Store OS demo</p>
  `;

  openPrintWindow(`Receipt ${record.id}`, markup);
}

function printInvoiceRecord(record) {
  if (!record) {
    return;
  }

  const lineItems = record.items
    .map((item) => `
      <tr>
        <td>${escapeHtml(item.name)}</td>
        <td>${escapeHtml(item.direction)}</td>
        <td>${escapeHtml(item.condition || "-")}</td>
        <td>${escapeHtml(money(item.price))}</td>
      </tr>`)
    .join("");

  const markup = `
    <h1>Invoice</h1>
    <p class="meta">${escapeHtml(record.id)} | Created ${escapeHtml(new Date(record.createdAt).toLocaleString())}</p>
    <div class="grid">
      <div class="card">
        <strong>Customer</strong>
        <p>${escapeHtml(record.customer?.name || "Walk-in customer")}</p>
        <p>${escapeHtml(record.customer?.phone || "No phone")}</p>
      </div>
      <div class="card">
        <strong>Invoice details</strong>
        <p>Status: ${escapeHtml(isInvoiceExpired(record.expiresAt) ? "Expired" : "Active")}</p>
        <p>Expires: ${escapeHtml(formatInvoiceDate(record.expiresAt))}</p>
        <p>Payment: ${escapeHtml(record.paymentMethod || "Not set")}</p>
      </div>
    </div>
    <table>
      <thead>
        <tr><th>Item</th><th>Direction</th><th>Condition</th><th>Price</th></tr>
      </thead>
      <tbody>${lineItems}</tbody>
    </table>
    <div class="totals">
      <p>Total IN: <strong>${escapeHtml(money(record.totals?.totalIn || 0))}</strong></p>
      <p>Total OUT: <strong>${escapeHtml(money(record.totals?.totalOut || 0))}</strong></p>
      <p>Balance: <strong>${escapeHtml(money(record.totals?.balance || 0))}</strong></p>
    </div>
    <p class="footer">Generated by CollectorsHub Store OS demo</p>
  `;

  openPrintWindow(`Invoice ${record.id}`, markup);
}

const SETTINGS_STORAGE_KEY = "collectorshub.settings.v1";
const INVENTORY_STORAGE_KEY = "collectorshub.inventory.v1";
const SAVED_INVOICES_STORAGE_KEY = "collectorshub.saved-invoices.v1";
const COMPLETED_TRANSACTIONS_STORAGE_KEY = "collectorshub.completed-transactions.v1";
const SALES_EVENTS_STORAGE_KEY = "collectorshub.sales-events.v1";
const EVENT_PUSH_LOGS_STORAGE_KEY = "collectorshub.event-push-logs.v1";

function createDefaultSettings() {
  return {
    store: {
      name: "CollectorsHub Downtown",
      locationBucket: "Downtown",
      phone: "",
    },
    receipt: {
      expiryDays: 7,
      includeNotes: true,
      headerText: "Thanks for shopping with CollectorsHub.",
      footerText: "Saved invoices follow your expiry defaults.",
    },
    compliance: {
      requireId: true,
      taxRate: 8.5,
      noticeText: "ID capture, contact records and transaction history are required before buy intake closes.",
    },
    inventoryDefaults: {
      condition: "New",
      location: "Back Stock",
    },
  };
}

function hydrateSettings(savedSettings) {
  const defaults = createDefaultSettings();
  if (!savedSettings || typeof savedSettings !== "object") {
    return defaults;
  }

  return {
    store: {
      ...defaults.store,
      ...(savedSettings.store && typeof savedSettings.store === "object" ? savedSettings.store : {}),
    },
    receipt: {
      ...defaults.receipt,
      ...(savedSettings.receipt && typeof savedSettings.receipt === "object" ? savedSettings.receipt : {}),
    },
    compliance: {
      ...defaults.compliance,
      ...(savedSettings.compliance && typeof savedSettings.compliance === "object" ? savedSettings.compliance : {}),
    },
    inventoryDefaults: {
      ...defaults.inventoryDefaults,
      ...(savedSettings.inventoryDefaults && typeof savedSettings.inventoryDefaults === "object"
        ? savedSettings.inventoryDefaults
        : {}),
    },
  };
}

function loadSettingsFromStorage() {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) {
      return createDefaultSettings();
    }
    return hydrateSettings(JSON.parse(raw));
  } catch {
    return createDefaultSettings();
  }
}

function loadArrayFromStorage(storageKey, fallback) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function loadInventoryFromStorage() {
  return loadArrayFromStorage(INVENTORY_STORAGE_KEY, initialInventory);
}

function loadSavedInvoicesFromStorage() {
  return loadArrayFromStorage(SAVED_INVOICES_STORAGE_KEY, initialSavedInvoices);
}

function loadCompletedTransactionsFromStorage() {
  return loadArrayFromStorage(COMPLETED_TRANSACTIONS_STORAGE_KEY, []);
}

function loadSalesEventsFromStorage() {
  return loadArrayFromStorage(SALES_EVENTS_STORAGE_KEY, seedSalesEvents);
}

function loadEventPushLogsFromStorage() {
  return loadArrayFromStorage(EVENT_PUSH_LOGS_STORAGE_KEY, []);
}

function App() {
  const [mode, setMode] = useState("transaction");
  const [transactionType, setTransactionType] = useState("buy");
  const [inventoryIntent, setInventoryIntent] = useState("");
  const [inventoryPrefillQuery, setInventoryPrefillQuery] = useState("");
  const [inventoryItems, setInventoryItems] = useState(() => loadInventoryFromStorage());
  const [savedInvoices, setSavedInvoices] = useState(() => loadSavedInvoicesFromStorage());
  const [completedTransactions, setCompletedTransactions] = useState(() => loadCompletedTransactionsFromStorage());
  const [salesEvents, setSalesEvents] = useState(() => loadSalesEventsFromStorage());
  const [eventPushLogs, setEventPushLogs] = useState(() => loadEventPushLogsFromStorage());
  const [settings, setSettings] = useState(() => loadSettingsFromStorage());
  const [invoiceToLoadId, setInvoiceToLoadId] = useState("");
  const [pendingPrintInvoiceId, setPendingPrintInvoiceId] = useState("");
  const [pendingPrintTransactionId, setPendingPrintTransactionId] = useState("");
  const [transactionPrefill, setTransactionPrefill] = useState(null);
  const [storageNotice, setStorageNotice] = useState("");

  const totalInventoryValue = inventoryItems.reduce((sum, item) => sum + item.price * (item.qty ?? 1), 0);
  const totalCost = inventoryItems.reduce((sum, item) => sum + item.cost * (item.qty ?? 1), 0);
  const storeProfile = {
    name: settings.store.name,
    locationBucket: settings.store.locationBucket,
    phone: settings.store.phone,
  };

  const derivedNetworkRequests = useMemo(() => {
    const records = [
      ...savedInvoices.map((record) => ({ ...record, sourceLabel: "Saved invoice" })),
      ...completedTransactions.map((record) => ({ ...record, sourceLabel: "Completed transaction" })),
    ];

    return records.flatMap((record) =>
      record.items.map((lineItem, index) => {
        const requestType = lineItem.direction === "OUT" ? "buy-from-store" : "sell-to-store";
        return {
          requestId: `req-derived-${record.id}-${index + 1}`,
          clientName: record.customer?.name || "Walk-in client",
          requestType,
          itemName: lineItem.name,
          category: inferCategoryFromName(lineItem.name),
          conditionPreference: lineItem.condition || "Any",
          targetPrice: Number(lineItem.price) || 0,
          locationBucket: bucketFromCustomerName(record.customer?.name || "Walk-in client"),
          createdAt: record.createdAt,
          urgency: urgencyFromCreatedAt(record.createdAt),
          notes: requestType === "buy-from-store" ? "Derived from prior customer purchase intent." : "Derived from prior customer sell intent.",
          sourceLabel: record.sourceLabel,
        };
      })
    );
  }, [savedInvoices, completedTransactions]);

  const collectorRequests = useMemo(
    () => [...seedNetworkRequests, ...derivedNetworkRequests],
    [derivedNetworkRequests]
  );

  const eventFollowers = useMemo(() => {
    const fromCollectors = collectors.map((collector) => ({
      followerId: `collector-${normalizeName(collector.name)}`,
      followerName: collector.name,
      followerType: "collector",
      preferredBucket: bucketFromCustomerName(collector.name),
      primaryCategory: inferCategoryFromName(collector.focus),
    }));

    const customerSources = [...savedInvoices, ...completedTransactions];
    const fromCustomers = customerSources
      .filter((record) => record.customer?.name)
      .map((record) => ({
        followerId: `customer-${normalizeName(`${record.customer.name}-${record.customer.phone || ""}`)}`,
        followerName: record.customer.name,
        followerType: "customer",
        preferredBucket: bucketFromCustomerName(record.customer.name),
        primaryCategory: inferCategoryFromName(record.items?.[0]?.name || ""),
      }));

    const merged = [...fromCollectors, ...fromCustomers];
    const uniqueById = new Map();
    merged.forEach((entry) => {
      uniqueById.set(entry.followerId, entry);
    });

    return Array.from(uniqueById.values());
  }, [completedTransactions, savedInvoices]);

  function markStorageFailure(actionLabel) {
    setStorageNotice((current) =>
      current || `Browser storage is unavailable. ${actionLabel} changes may not persist after refresh.`
    );
  }

  function persistState(storageKey, value, actionLabel) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value));
    } catch {
      markStorageFailure(actionLabel);
    }
  }

  useEffect(() => {
    try {
      const probeKey = "collectorshub.storage-probe";
      localStorage.setItem(probeKey, "ok");
      localStorage.removeItem(probeKey);
    } catch {
      markStorageFailure("Data");
    }
  }, []);

  useEffect(() => {
    persistState(SETTINGS_STORAGE_KEY, settings, "Settings");
  }, [settings]);

  useEffect(() => {
    persistState(INVENTORY_STORAGE_KEY, inventoryItems, "Inventory");
  }, [inventoryItems]);

  useEffect(() => {
    persistState(SAVED_INVOICES_STORAGE_KEY, savedInvoices, "Saved invoice");
  }, [savedInvoices]);

  useEffect(() => {
    persistState(COMPLETED_TRANSACTIONS_STORAGE_KEY, completedTransactions, "Transaction history");
  }, [completedTransactions]);

  useEffect(() => {
    persistState(SALES_EVENTS_STORAGE_KEY, salesEvents, "Sales events");
  }, [salesEvents]);

  useEffect(() => {
    persistState(EVENT_PUSH_LOGS_STORAGE_KEY, eventPushLogs, "Push log");
  }, [eventPushLogs]);

  function handleAddToInventory(data) {
    const qty = Math.max(1, Number(data.qty) || 1);
    setInventoryItems((current) => {
      const existing = current.findIndex((item) => matchesInventoryFactors(item, data));
      if (existing !== -1) {
        return current.map((item, i) =>
          i === existing ? { ...item, qty: item.qty + qty } : item
        );
      }
      const sku = `CH-${Date.now().toString().slice(-6)}`;
      return [
        {
          sku,
          title: data.title,
          status: data.status || "In stock",
          qty,
          price: Number(data.price) || 0,
          cost: Number(data.cost) || 0,
          condition: data.condition || "",
          location: data.location || "Intake",
          source: data.source || "Catalog add",
          notes: data.notes || "",
        },
        ...current,
      ];
    });
  }

  function handleRemoveInventoryItem(sku) {
    setInventoryItems((current) => current.filter((item) => item.sku !== sku));
  }

  function handleUpdateInventoryItem(sku, updates) {
    setInventoryItems((current) =>
      current.map((item) =>
        item.sku === sku
          ? {
              ...item,
              ...updates,
              qty: Math.max(1, Number(updates.qty) || item.qty || 1),
              price: Number(updates.price) || item.price,
              cost: Number(updates.cost) || item.cost,
            }
          : item
      )
    );
  }

  function applyInventoryChange(record) {
    setInventoryItems((current) => {
      const next = [...current];

      record.items.forEach((lineItem, index) => {
        if (lineItem.direction === "OUT") {
          const inventoryIndex = next.findIndex((entry) => normalizeName(entry.title) === normalizeName(lineItem.name));
          if (inventoryIndex !== -1) {
            const currentQty = next[inventoryIndex].qty || 1;
            if (currentQty > 1) {
              next[inventoryIndex] = { ...next[inventoryIndex], qty: currentQty - 1 };
            } else {
              next.splice(inventoryIndex, 1);
            }
          }
          return;
        }

        const incomingItem = {
          title: lineItem.name,
          condition: lineItem.condition,
          status: "In stock",
          price: lineItem.price,
          cost: lineItem.price,
          location: "Intake",
          source: "Completed transaction",
        };
        const existingIndex = next.findIndex((entry) => matchesInventoryFactors(entry, incomingItem));
        if (existingIndex !== -1) {
          next[existingIndex] = { ...next[existingIndex], qty: (next[existingIndex].qty || 1) + 1 };
        } else {
          const skuSuffix = String(index + 1).padStart(2, "0");
          const generatedSku = `CH-${Date.now().toString().slice(-6)}-${skuSuffix}`;
          next.unshift({
            sku: generatedSku,
            title: lineItem.name,
            status: "In stock",
            qty: 1,
            price: lineItem.price,
            cost: lineItem.price,
            condition: lineItem.condition,
            location: "Intake",
            source: "Completed transaction",
            notes: "",
          });
        }
      });

      return next;
    });
  }

  function handleTransactionCompleted(record) {
    applyInventoryChange(record);
    setCompletedTransactions((current) => [record, ...current]);
    setPendingPrintTransactionId(record.id);
    setMode("transaction-history");
  }

  function handleInvoiceSaved(record) {
    setSavedInvoices((current) => [record, ...current]);
    setPendingPrintInvoiceId(record.id);
    setMode("invoice");
  }

  function handleOpenInvoiceInTransaction(invoiceId) {
    setInvoiceToLoadId(invoiceId);
    setMode("transaction");
  }

  function handleCompleteInvoice(invoiceId) {
    const invoice = savedInvoices.find((record) => record.id === invoiceId);
    if (!invoice) {
      return "Invoice not found.";
    }

    if (isInvoiceExpired(invoice.expiresAt)) {
      return `Invoice ${invoice.id} is expired and cannot be completed.`;
    }

    if (!invoice.paymentMethod) {
      return "This invoice has no payment method. Reopen it in Transaction and set payment first.";
    }

    const completedRecord = {
      ...invoice,
      actionType: "completed",
    };

    applyInventoryChange(completedRecord);
    setCompletedTransactions((current) => [completedRecord, ...current]);
    setPendingPrintTransactionId(completedRecord.id);
    setPendingPrintInvoiceId("");
    setSavedInvoices((current) => current.filter((record) => record.id !== invoiceId));
    setMode("transaction-history");

    return "";
  }

  function handleOpenInventory(intent = "", prefillQuery = "") {
    setInventoryIntent(intent);
    setInventoryPrefillQuery(prefillQuery);
    setMode("inventory");
  }

  function handleStartTransactionFromRequest(request) {
    setTransactionPrefill({
      clientName: request.clientName,
      itemName: request.itemName,
      requestId: request.requestId,
      requestType: request.requestType,
    });
    setMode("transaction");
  }

  function handleResetDemoData() {
    setInventoryItems(initialInventory);
    setSavedInvoices(initialSavedInvoices);
    setCompletedTransactions([]);
    setSalesEvents(seedSalesEvents);
    setEventPushLogs([]);
    setInvoiceToLoadId("");
    setPendingPrintInvoiceId("");
    setPendingPrintTransactionId("");
    setTransactionPrefill(null);
    setInventoryIntent("");
    setInventoryPrefillQuery("");
    setTransactionType("buy");
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark">
            <Layers3 size={24} />
          </div>
          <div>
            <strong>CollectorsHub</strong>
            <span>Store OS + marketplace DEMO</span>
          </div>
        </div>

        <nav className="primary-nav" aria-label="Primary">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button className={mode === item.key ? "active" : ""} key={item.key} onClick={() => setMode(item.key)}>
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <section className="compliance-block">
          <ShieldCheck size={20} />
          <div>
            <strong>Compliance ready</strong>
            <p>{settings.compliance.noticeText}</p>
          </div>
        </section>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Unified collectible operations</p>
            <h1>{pageTitles[mode]}</h1>
          </div>
        </header>

        {storageNotice && (
          <div className="sales-events-banner">
            <span>{storageNotice}</span>
            <button className="secondary-button" onClick={() => setStorageNotice("")} type="button">Dismiss</button>
          </div>
        )}

        <div className={mode === "transaction" ? "" : "hidden"}>
          <TransactionScreen
            inventoryItems={inventoryItems}
            invoiceToLoadId={invoiceToLoadId}
            settings={settings}
            savedInvoices={savedInvoices}
            transactionPrefill={transactionPrefill}
            onInvoiceLoaded={() => setInvoiceToLoadId("")}
            onTransactionPrefillHandled={() => setTransactionPrefill(null)}
            onInvoiceSaved={handleInvoiceSaved}
            onTransactionCompleted={handleTransactionCompleted}
          />
        </div>

        {mode === "store-desk" && (
          <StoreDesk
            completedTransactions={completedTransactions}
            inventoryItems={inventoryItems}
            onGoToTransaction={() => setMode("transaction")}
            onOpenInventory={handleOpenInventory}
            onRemoveInventoryItem={handleRemoveInventoryItem}
            onUpdateInventoryItem={handleUpdateInventoryItem}
            totalCost={totalCost}
            totalInventoryValue={totalInventoryValue}
            transactionType={transactionType}
            setTransactionType={setTransactionType}
          />
        )}

        {mode === "inventory" && (
          <InventoryView
            inventoryDefaults={settings.inventoryDefaults}
            inventoryIntent={inventoryIntent}
            inventoryItems={inventoryItems}
            onAddToInventory={handleAddToInventory}
            onInventoryIntentHandled={() => setInventoryIntent("")}
            onInventoryPrefillHandled={() => setInventoryPrefillQuery("")}
            prefillQuery={inventoryPrefillQuery}
            onRemoveItem={handleRemoveInventoryItem}
            onUpdateItem={handleUpdateInventoryItem}
          />
        )}

        {mode === "collector-network" && (
          <CollectorView
            inventoryItems={inventoryItems}
            requests={collectorRequests}
            storeProfile={storeProfile}
            onOpenInventoryForItem={(itemName) => handleOpenInventory("inventory", itemName)}
            onOpenCatalog={() => handleOpenInventory("catalog")}
            onStartTransaction={handleStartTransactionFromRequest}
          />
        )}

        {mode === "invoice" && (
          <InvoiceView
            onCompleteInvoice={handleCompleteInvoice}
            onOpenInvoice={handleOpenInvoiceInTransaction}
            pendingPrintInvoiceId={pendingPrintInvoiceId}
            savedInvoices={savedInvoices}
            setPendingPrintInvoiceId={setPendingPrintInvoiceId}
          />
        )}
        {mode === "transaction-history" && (
          <TransactionHistoryView
            completedTransactions={completedTransactions}
            pendingPrintTransactionId={pendingPrintTransactionId}
            setPendingPrintTransactionId={setPendingPrintTransactionId}
          />
        )}
        {mode === "sales-events" && (
          <SalesEventsView
            eventPushLogs={eventPushLogs}
            events={salesEvents}
            followers={eventFollowers}
            inventoryItems={inventoryItems}
            requests={collectorRequests}
            setEventPushLogs={setEventPushLogs}
            setSalesEvents={setSalesEvents}
            completedTransactions={completedTransactions}
            storeProfile={storeProfile}
            onOpenCatalog={() => handleOpenInventory("catalog")}
            onOpenInventory={() => handleOpenInventory("inventory")}
            onOpenHistory={() => setMode("transaction-history")}
            onOpenCollectorNetwork={() => setMode("collector-network")}
          />
        )}
        {mode === "settings" && (
          <SettingsView
            settings={settings}
            onResetDemoData={handleResetDemoData}
            onSaveSettings={setSettings}
          />
        )}
      </section>
    </main>
  );
}

function TransactionScreen({
  inventoryItems,
  invoiceToLoadId,
  settings,
  savedInvoices,
  transactionPrefill,
  onInvoiceLoaded,
  onTransactionPrefillHandled,
  onInvoiceSaved,
  onTransactionCompleted,
}) {
  const [isPureSellMode, setIsPureSellMode] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [notes, setNotes] = useState(settings.receipt.includeNotes ? settings.receipt.headerText : "");
  const [invoiceLookupId, setInvoiceLookupId] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [pendingCatalogItem, setPendingCatalogItem] = useState(null);
  const [pendingDirection, setPendingDirection] = useState("OUT");
  const [pendingCondition, setPendingCondition] = useState("NM");
  const [pendingDirectionLocked, setPendingDirectionLocked] = useState(false);
  const [pendingRuleMessage, setPendingRuleMessage] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [invoiceExpiryDate, setInvoiceExpiryDate] = useState(addDaysToDateString(settings.receipt.expiryDays));
  const [transactionNotice, setTransactionNotice] = useState("");
  const [showCompleteConfirm, setShowCompleteConfirm] = useState(false);
  const [isSavingInvoice, setIsSavingInvoice] = useState(false);
  const [isCompletingTransaction, setIsCompletingTransaction] = useState(false);
  const [items, setItems] = useState([
    {
      id: "txn-1",
      name: "Charizard Holo",
      price: 200,
      direction: "IN",
      condition: "NM",
      sellEligible: true,
      image: "https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "txn-2",
      name: "Xbox Controller",
      price: 25,
      direction: "IN",
      condition: "LP",
      sellEligible: false,
      image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "txn-3",
      name: "PS5 Console",
      price: 500,
      direction: "OUT",
      condition: "NM",
      sellEligible: false,
      image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=300&q=80",
    },
  ]);

  const inventoryNameIndex = useMemo(() => {
    return new Set(inventoryItems.map((item) => normalizeName(item.title)));
  }, [inventoryItems]);

  function isSellEligible(name) {
    return inventoryNameIndex.has(normalizeName(name));
  }

  function resolveItemImage(name) {
    const catalogItem = searchableCatalog.find((entry) => normalizeName(entry.name) === normalizeName(name));
    return catalogItem?.image || "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=300&q=80";
  }

  const catalogMatches = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return [];
    }
    return searchableCatalog.filter((item) => {
      return item.name.toLowerCase().includes(query) || item.sku.toLowerCase().includes(query);
    }).slice(0, 6);
  }, [searchQuery]);

  const totalIn = useMemo(() => {
    return items.filter((item) => item.direction === "IN").reduce((sum, item) => sum + item.price, 0);
  }, [items]);

  const totalOut = useMemo(() => {
    return items.filter((item) => item.direction === "OUT").reduce((sum, item) => sum + item.price, 0);
  }, [items]);

  const balance = totalOut - totalIn;
  const hasItems = items.length > 0;
  const requiresSellerDetails = settings.compliance.requireId && !isPureSellMode && items.some((item) => item.direction === "IN");
  const missingRequiredDetails =
    requiresSellerDetails &&
    (customerName.trim().length === 0 || phoneNumber.trim().length === 0 || idNumber.trim().length === 0);
  const missingInvoiceExpiryDate = invoiceExpiryDate.trim().length === 0;
  const missingPaymentMethod = paymentMethod.length === 0;
  const completionBlocked = !hasItems || missingRequiredDetails || missingPaymentMethod;

  function updatePrice(id, value) {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== id) {
          return item;
        }
        const numericValue = Number(value);
        return {
          ...item,
          price: Number.isFinite(numericValue) && numericValue >= 0 ? numericValue : 0,
        };
      }),
    );
  }

  function toggleDirection(id) {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== id) {
          return item;
        }

        if (item.direction === "IN") {
          if (!item.sellEligible) {
            return item;
          }
          return { ...item, direction: "OUT" };
        }

        if (isPureSellMode) {
          return item;
        }

        return { ...item, direction: "IN" };
      }),
    );
  }

  function removeItem(id) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  function startAddFromCatalog(catalogItem) {
    const catalogSellEligible = isSellEligible(catalogItem.name);

    setPendingCatalogItem(catalogItem);
    setPendingCondition(catalogItem.condition);

    if (!catalogSellEligible) {
      setPendingDirection("IN");
      setPendingDirectionLocked(true);
      setPendingRuleMessage("This item is not in store inventory, so it is auto-set to Buying (IN).");
      return;
    }

    if (isPureSellMode) {
      setPendingDirection("OUT");
      setPendingDirectionLocked(true);
      setPendingRuleMessage("Pure Sell mode is active, so this item is fixed to Selling (OUT).");
      return;
    }

    setPendingDirection(catalogItem.direction);
    setPendingDirectionLocked(false);
    setPendingRuleMessage("");
  }

  function confirmAddFromCatalog() {
    if (!pendingCatalogItem) {
      return;
    }

    const newItem = {
      id: `txn-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      name: pendingCatalogItem.name,
      price: pendingCatalogItem.price,
      direction: pendingDirection,
      condition: pendingCondition,
      sellEligible: isSellEligible(pendingCatalogItem.name),
      image: pendingCatalogItem.image,
    };

    setItems((current) => [newItem, ...current]);
    setPendingCatalogItem(null);
    setPendingRuleMessage("");
    setSearchQuery("");
  }

  function cancelAddFromCatalog() {
    setPendingCatalogItem(null);
    setPendingRuleMessage("");
  }

  function handlePureSellModeChange(enabled) {
    setIsPureSellMode(enabled);

    if (enabled) {
      setItems((current) =>
        current.map((item) => {
          if (!item.sellEligible) {
            return item;
          }
          return { ...item, direction: "OUT" };
        }),
      );
    }
  }

  function createTransactionRecord(actionType) {
    const createdAt = new Date();
    return {
      id: `TXN-${createdAt.getFullYear()}${String(createdAt.getMonth() + 1).padStart(2, "0")}${String(createdAt.getDate()).padStart(2, "0")}-${Math.floor(Math.random() * 9000 + 1000)}`,
      createdAt: createdAt.toISOString(),
      actionType,
      mode: isPureSellMode ? "Pure Sell" : "Standard",
      paymentMethod,
      expiresAt: invoiceExpiryDate || null,
      customer: {
        name: customerName,
        phone: phoneNumber,
        idNumber,
        notes,
      },
      totals: {
        totalIn,
        totalOut,
        balance,
      },
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        direction: item.direction,
        condition: item.condition,
        price: item.price,
      })),
    };
  }

  function resetTransaction() {
    setCustomerName("");
    setPhoneNumber("");
    setIdNumber("");
    setNotes(settings.receipt.includeNotes ? settings.receipt.headerText : "");
    setSearchQuery("");
    setPendingCatalogItem(null);
    setPendingRuleMessage("");
    setPaymentMethod("");
    setInvoiceExpiryDate(addDaysToDateString(settings.receipt.expiryDays));
    setItems([]);
  }

  useEffect(() => {
    setInvoiceExpiryDate((current) => (current ? current : addDaysToDateString(settings.receipt.expiryDays)));
    setNotes((current) => {
      if (current) {
        return current;
      }
      return settings.receipt.includeNotes ? settings.receipt.headerText : "";
    });
  }, [settings.receipt.expiryDays, settings.receipt.headerText, settings.receipt.includeNotes]);

  function handleSaveInvoice() {
    if (isSavingInvoice) {
      return;
    }
    if (!hasItems) {
      setTransactionNotice("Add at least one item before saving an invoice.");
      return;
    }
    if (missingRequiredDetails) {
      setTransactionNotice("Customer name, phone, and ID are required for buy-in transactions.");
      return;
    }
    if (missingInvoiceExpiryDate) {
      setTransactionNotice("Set an invoice expiry date before saving invoice.");
      return;
    }
    if (isInvoiceExpired(invoiceExpiryDate)) {
      setTransactionNotice("Invoice expiry date must be today or later.");
      return;
    }

    setIsSavingInvoice(true);
    try {
      const record = createTransactionRecord("saved");
      onInvoiceSaved(record);
      setTransactionNotice(`Invoice saved as ${record.id}.`);
    } finally {
      setIsSavingInvoice(false);
    }
  }

  function hydrateFromInvoice(match) {
    setIsPureSellMode(match.mode === "Pure Sell");
    setCustomerName(match.customer?.name || "");
    setPhoneNumber(match.customer?.phone || "");
    setIdNumber(match.customer?.idNumber || "");
    setNotes(match.customer?.notes || "");
    setPaymentMethod(match.paymentMethod || "");
    setInvoiceExpiryDate(match.expiresAt || "");
    setItems(
      match.items.map((item, index) => ({
        id: `lookup-${Date.now()}-${index}`,
        name: item.name,
        price: item.price,
        direction: item.direction,
        condition: item.condition,
        sellEligible: isSellEligible(item.name),
        image: resolveItemImage(item.name),
      })),
    );
    setSearchQuery("");
    setPendingCatalogItem(null);
    setPendingRuleMessage("");
    setShowCompleteConfirm(false);
  }

  function pullUpInvoice() {
    const lookupValue = invoiceLookupId.trim().toLowerCase();
    if (lookupValue.length === 0) {
      setTransactionNotice("Enter an invoice number to pull it up.");
      return;
    }

    const match = savedInvoices.find((record) => record.id.toLowerCase() === lookupValue);
    if (!match) {
      setTransactionNotice(`No saved invoice found for ${invoiceLookupId.trim()}.`);
      return;
    }

    hydrateFromInvoice(match);
    setTransactionNotice(`Invoice ${match.id} loaded into transaction.`);
  }

  useEffect(() => {
    if (!invoiceToLoadId) {
      return;
    }
    const match = savedInvoices.find((record) => record.id === invoiceToLoadId);
    if (match) {
      setInvoiceLookupId(match.id);
      hydrateFromInvoice(match);
      setTransactionNotice(`Invoice ${match.id} loaded into transaction.`);
    } else {
      setTransactionNotice(`No saved invoice found for ${invoiceToLoadId}.`);
    }
    onInvoiceLoaded();
  }, [invoiceToLoadId, onInvoiceLoaded, savedInvoices]);

  useEffect(() => {
    if (!transactionPrefill) {
      return;
    }

    setSearchQuery(transactionPrefill.itemName || "");
    if (transactionPrefill.clientName) {
      setCustomerName((current) => (current ? current : transactionPrefill.clientName));
    }

    const normalizedRequest = normalizeName(transactionPrefill.itemName || "");
    const preferredMatch = searchableCatalog.find((entry) => normalizeName(entry.name) === normalizedRequest)
      || searchableCatalog.find((entry) => normalizeName(entry.name).includes(normalizedRequest));

    if (preferredMatch) {
      startAddFromCatalog(preferredMatch);
      if (transactionPrefill.requestType === "sell-to-store") {
        setPendingDirection("IN");
        setPendingDirectionLocked(true);
        setPendingRuleMessage("Collector sell request prefilled as Buying (IN). Confirm and add to continue.");
      }
      setTransactionNotice(`Request ${transactionPrefill.requestId} prefilled for ${transactionPrefill.itemName}.`);
    } else {
      setTransactionNotice(`Request ${transactionPrefill.requestId} loaded. Search prefilled for ${transactionPrefill.itemName}.`);
    }

    onTransactionPrefillHandled();
  }, [onTransactionPrefillHandled, transactionPrefill]);

  function handleCompleteTransaction() {
    if (completionBlocked) {
      if (!hasItems) {
        setTransactionNotice("Add at least one item before completing transaction.");
      } else if (missingRequiredDetails) {
        setTransactionNotice("Customer name, phone, and ID are required for buy-in transactions.");
      } else if (missingPaymentMethod) {
        setTransactionNotice("Select a payment method before completing transaction.");
      }
      return;
    }

    setShowCompleteConfirm(true);
  }

  function confirmCompleteTransaction() {
    if (isCompletingTransaction) {
      return;
    }

    setIsCompletingTransaction(true);
    try {
      const record = createTransactionRecord("completed");
      onTransactionCompleted(record);
      setTransactionNotice(`Transaction ${record.id} completed.`);
      setShowCompleteConfirm(false);
      resetTransaction();
    } finally {
      setIsCompletingTransaction(false);
    }
  }

  function addFirstCatalogMatch() {
    if (catalogMatches.length > 0) {
      startAddFromCatalog(catalogMatches[0]);
    }
  }

  return (
    <section className="rounded-2xl bg-gray-50 p-4 md:p-5">
      <div className="mb-4 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Live POS Transaction</p>
        <p className="mt-1 text-sm text-gray-600">Scan, price, and settle in one workflow.</p>
        <div className="mt-3 grid gap-2 md:grid-cols-[minmax(0,1fr)_auto]">
          <input
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            onChange={(event) => setInvoiceLookupId(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                pullUpInvoice();
              }
            }}
            placeholder="Enter invoice number (e.g. TXN-20260506-1234)"
            value={invoiceLookupId}
          />
          <button
            className="rounded-lg border border-blue-300 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
            onClick={pullUpInvoice}
            type="button"
          >
            Pull Invoice
          </button>
        </div>
        <div className="mt-3 inline-flex rounded-lg border border-gray-300 p-1 text-xs font-semibold">
          <button
            className={`rounded-md px-3 py-1 ${!isPureSellMode ? "bg-gray-900 text-white" : "text-gray-700"}`}
            onClick={() => handlePureSellModeChange(false)}
            type="button"
          >
            Standard
          </button>
          <button
            className={`rounded-md px-3 py-1 ${isPureSellMode ? "bg-blue-600 text-white" : "text-gray-700"}`}
            onClick={() => handlePureSellModeChange(true)}
            type="button"
          >
            Pure Sell
          </button>
        </div>
        {isPureSellMode && (
          <p className="mt-2 text-xs font-medium text-blue-700">Pure Sell mode keeps intake details optional and locks sell-eligible items to OUT.</p>
        )}
      </div>

      <div className="grid gap-4 xl:grid-cols-[300px_minmax(0,1fr)_340px]">
        <CustomerPanel
          complianceNoticeText={settings.compliance.noticeText}
          customerName={customerName}
          idNumber={idNumber}
          isPureSellMode={isPureSellMode}
          notes={notes}
          phoneNumber={phoneNumber}
          setCustomerName={setCustomerName}
          setIdNumber={setIdNumber}
          setNotes={setNotes}
          setPhoneNumber={setPhoneNumber}
          requiresSellerDetails={requiresSellerDetails}
        />

        <ItemList
          catalogMatches={catalogMatches}
          isItemSellEligible={isSellEligible}
          items={items}
          onAddFirstCatalogMatch={addFirstCatalogMatch}
          onCancelAddFromCatalog={cancelAddFromCatalog}
          onConfirmAddFromCatalog={confirmAddFromCatalog}
          onSelectCatalogItem={startAddFromCatalog}
          onPriceChange={updatePrice}
          onRemove={removeItem}
          onToggleDirection={toggleDirection}
          pendingCatalogItem={pendingCatalogItem}
          pendingCondition={pendingCondition}
          pendingDirection={pendingDirection}
          pendingDirectionLocked={pendingDirectionLocked}
          pendingRuleMessage={pendingRuleMessage}
          searchQuery={searchQuery}
          isPureSellMode={isPureSellMode}
          setPendingCondition={setPendingCondition}
          setPendingDirection={setPendingDirection}
          setSearchQuery={setSearchQuery}
        />

        <SummaryPanel
          balance={balance}
          completionBlocked={completionBlocked}
          hasItems={hasItems}
          invoiceExpiryDate={invoiceExpiryDate}
          isCompletingTransaction={isCompletingTransaction}
          isSavingInvoice={isSavingInvoice}
          missingPaymentMethod={missingPaymentMethod}
          missingInvoiceExpiryDate={missingInvoiceExpiryDate}
          missingRequiredDetails={missingRequiredDetails}
          onCancelTransaction={resetTransaction}
          onCompleteTransaction={handleCompleteTransaction}
          onInvoiceExpiryDateChange={setInvoiceExpiryDate}
          onPaymentMethodChange={setPaymentMethod}
          onSaveInvoice={handleSaveInvoice}
          paymentMethod={paymentMethod}
          requiresSellerDetails={requiresSellerDetails}
          taxRate={settings.compliance.taxRate}
          totalIn={totalIn}
          totalOut={totalOut}
        />
      </div>

      {transactionNotice && (
        <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-800">
          {transactionNotice}
        </div>
      )}

      {showCompleteConfirm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-4 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900">Confirm completion</h3>
            <p className="mt-2 text-sm text-gray-600">You are about to complete this transaction with {items.length} items and a balance of {money(balance)}.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100" onClick={() => setShowCompleteConfirm(false)} type="button">
                Back
              </button>
              <button className="rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300" disabled={isCompletingTransaction} onClick={confirmCompleteTransaction} type="button">
                {isCompletingTransaction ? "Completing..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function CustomerPanel({
  complianceNoticeText,
  customerName,
  idNumber,
  isPureSellMode,
  notes,
  phoneNumber,
  requiresSellerDetails,
  setCustomerName,
  setIdNumber,
  setNotes,
  setPhoneNumber,
}) {
  return (
    <aside className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Customer</h2>
      <div className="mt-4 space-y-3">
        <label className="block text-xs font-medium uppercase tracking-wide text-gray-500">
          Customer name {requiresSellerDetails ? "*" : ""}
          <input
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            aria-required={requiresSellerDetails}
            onChange={(event) => setCustomerName(event.target.value)}
            placeholder="Optional"
            required={requiresSellerDetails}
            value={customerName}
          />
        </label>
        <label className="block text-xs font-medium uppercase tracking-wide text-gray-500">
          Phone number {requiresSellerDetails ? "*" : ""}
          <input
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            aria-required={requiresSellerDetails}
            onChange={(event) => setPhoneNumber(event.target.value)}
            placeholder="Optional"
            required={requiresSellerDetails}
            value={phoneNumber}
          />
        </label>
        <label className="block text-xs font-medium uppercase tracking-wide text-gray-500">
          Government ID {requiresSellerDetails ? "*" : ""}
          <input
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            aria-required={requiresSellerDetails}
            onChange={(event) => setIdNumber(event.target.value)}
            placeholder="Optional"
            required={requiresSellerDetails}
            value={idNumber}
          />
        </label>
      </div>

      <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
        <BadgeCheck size={14} />
        {idNumber.trim().length > 0 ? "Verified" : "Not captured"}
      </div>

      {requiresSellerDetails && (
        <p className="mt-2 text-xs font-medium text-amber-700">{complianceNoticeText}</p>
      )}

      {isPureSellMode && (
        <p className="mt-2 text-xs font-medium text-blue-700">Pure Sell mode is active. Intake details stay optional unless IN items exist.</p>
      )}

      <details className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-3">
        <summary className="cursor-pointer text-sm font-semibold text-gray-700">More details</summary>
        <div className="mt-3 space-y-3">
          <label className="block text-xs font-medium uppercase tracking-wide text-gray-500">
            Notes
            <textarea
              className="mt-1 min-h-20 w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Optional"
              value={notes}
            />
          </label>
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100">
            <Camera size={16} />
            Capture ID
          </button>
        </div>
      </details>
    </aside>
  );
}

function ItemList({
  catalogMatches,
  isItemSellEligible,
  isPureSellMode,
  items,
  onAddFirstCatalogMatch,
  onCancelAddFromCatalog,
  onConfirmAddFromCatalog,
  onPriceChange,
  onRemove,
  onSelectCatalogItem,
  onToggleDirection,
  pendingCatalogItem,
  pendingCondition,
  pendingDirection,
  pendingDirectionLocked,
  pendingRuleMessage,
  searchQuery,
  setPendingCondition,
  setPendingDirection,
  setSearchQuery,
}) {
  const [showCatalogFinder, setShowCatalogFinder] = useState(false);

  function handleOpenCatalogFinder() {
    setShowCatalogFinder(true);
  }

  function handleApplyCatalogItem(item) {
    onSelectCatalogItem(item);
    setSearchQuery(item.name);
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Transaction</h2>
      <label className="mt-4 flex items-center gap-2 rounded-xl border-2 border-blue-100 bg-blue-50/40 px-4 py-3 shadow-sm">
        <Search size={16} className="text-gray-500" />
        <input
          autoFocus
          className="w-full bg-transparent text-base font-medium text-gray-900 outline-none placeholder:text-gray-400"
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handleOpenCatalogFinder();
            }
          }}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Scan barcode or search item..."
          value={searchQuery}
        />
      </label>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button className="secondary-button" onClick={handleOpenCatalogFinder} type="button">
          <Library size={15} />
          Search catalog
        </button>
        {searchQuery.trim().length > 0 && catalogMatches.length > 0 && (
          <button className="secondary-button" onClick={onAddFirstCatalogMatch} type="button">
            Quick add top match
          </button>
        )}
      </div>

      {searchQuery.trim().length > 0 && (
        <div className="mt-3 rounded-lg border border-gray-200 bg-white p-2">
          <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-gray-500">Search results</p>
          <div className="space-y-2">
            {catalogMatches.length === 0 && (
              <p className="px-2 py-2 text-sm text-gray-500">No catalog matches</p>
            )}

            {catalogMatches.map((item) => (
              <button
                className="flex w-full items-center justify-between rounded-md border border-gray-200 px-2 py-2 text-left hover:bg-gray-50"
                key={item.sku}
                onClick={() => onSelectCatalogItem(item)}
                type="button"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-gray-800">{item.name}</span>
                  <span className="block text-xs text-gray-500">
                    {item.sku} • {formatConditionLabel(item.condition)} • {isItemSellEligible(item.name) ? "In inventory" : "Not in inventory"}
                  </span>
                </span>
                <span className="ml-3 text-sm font-semibold text-gray-700">Add {money(item.price)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {pendingCatalogItem && (
        <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50 p-3">
          <p className="text-sm font-semibold text-gray-800">Add {pendingCatalogItem.name}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Transaction side
              {pendingDirectionLocked ? (
                <div className="mt-1 rounded border border-gray-300 bg-gray-100 px-2 py-2 text-sm text-gray-700">
                  {pendingDirection === "IN" ? "Buying (IN)" : "Selling (OUT)"}
                </div>
              ) : (
                <select
                  className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-2 text-sm text-gray-900 outline-none"
                  onChange={(event) => setPendingDirection(event.target.value)}
                  value={pendingDirection}
                >
                  <option value="IN">Buying (IN)</option>
                  <option value="OUT">Selling (OUT)</option>
                </select>
              )}
            </label>

            <label className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Condition
              <select
                className="mt-1 w-full rounded border border-gray-300 bg-white px-2 py-2 text-sm text-gray-900 outline-none"
                onChange={(event) => setPendingCondition(event.target.value)}
                value={pendingCondition}
              >
                  <option value="NM">Near Mint</option>
                  <option value="LP">Light Play</option>
                  <option value="VG">Very Good</option>
                  <option value="G">Good</option>
                <option value="Poor">Poor</option>
              </select>
            </label>
          </div>

          {pendingRuleMessage && <p className="mt-2 text-xs font-medium text-blue-700">{pendingRuleMessage}</p>}

          <div className="mt-3 flex gap-2">
            <button className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100" onClick={onCancelAddFromCatalog} type="button">
              Cancel
            </button>
            <button className="rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700" onClick={onConfirmAddFromCatalog} type="button">
              Add item
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 space-y-3">
        {items.length === 0 && (
          <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
            No matching items
          </div>
        )}

        {items.map((item) => (
          <article className="grid gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm md:grid-cols-[minmax(0,1fr)_auto] md:items-center" key={item.id}>
            <div className="flex min-w-0 items-center gap-3">
              <img alt="" className="h-12 w-12 rounded-md object-cover" src={item.image} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-900">{item.name}</p>
                <div className="mt-1 flex items-center gap-2">
                  <button
                    className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                      item.direction === "IN" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                    }`}
                    disabled={(item.direction === "IN" && !item.sellEligible) || (item.direction === "OUT" && isPureSellMode)}
                    onClick={() => onToggleDirection(item.id)}
                    type="button"
                  >
                    {item.direction}
                  </button>
                  <span className="inline-flex rounded-full bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-600">
                    {item.condition}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <label className="text-xs font-medium uppercase tracking-wide text-gray-500">
                Price
                <input
                  className="mt-1 w-24 rounded border border-gray-300 px-2 py-1 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  min="0"
                  onChange={(event) => onPriceChange(item.id, event.target.value)}
                  type="number"
                  value={item.price}
                />
              </label>
              <div className="min-w-20 text-right text-sm font-semibold text-gray-900">{money(item.price)}</div>
              <button
                aria-label={`Remove ${item.name}`}
                className="text-sm font-medium text-red-500 hover:text-red-700"
                onClick={() => onRemove(item.id)}
                type="button"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>

      <CatalogFinderModal
        initialQuery={searchQuery}
        isOpen={showCatalogFinder}
        onApplyItem={handleApplyCatalogItem}
        onClose={() => setShowCatalogFinder(false)}
      />
    </section>
  );
}

function CatalogFinderModal({ initialQuery, isOpen, onApplyItem, onClose }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [franchise, setFranchise] = useState("All Franchises");
  const [year, setYear] = useState("All Years");
  const [activeSku, setActiveSku] = useState("");
  const [activeTab, setActiveTab] = useState("add");
  const [offerPrice, setOfferPrice] = useState("");
  const [condition, setCondition] = useState("Sealed");
  const [isGraded, setIsGraded] = useState(false);
  const [gradeScore, setGradeScore] = useState("9.8");

  const catalogRecords = useMemo(() => searchableCatalog.map((item) => buildCatalogFinderRecord(item)), []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    setQuery(initialQuery || "");
    setCategory("All Categories");
    setFranchise("All Franchises");
    setYear("All Years");
    setActiveSku("");
    setActiveTab("add");
    setOfferPrice("");
    setCondition("Sealed");
    setIsGraded(false);
    setGradeScore("9.8");
  }, [initialQuery, isOpen]);

  const categoryOptions = useMemo(
    () => ["All Categories", ...Array.from(new Set(catalogRecords.map((item) => item.category))).sort((a, b) => a.localeCompare(b))],
    [catalogRecords]
  );
  const franchiseOptions = useMemo(
    () => ["All Franchises", ...Array.from(new Set(catalogRecords.map((item) => item.franchise))).sort((a, b) => a.localeCompare(b))],
    [catalogRecords]
  );
  const yearOptions = useMemo(
    () => ["All Years", ...Array.from(new Set(catalogRecords.map((item) => String(item.releaseYear)))).sort((a, b) => Number(b) - Number(a))],
    [catalogRecords]
  );

  const filteredCatalog = useMemo(() => {
    return catalogRecords.filter((item) => {
      const text = `${item.name} ${item.sku} ${item.franchise} ${item.category}`.toLowerCase();
      const matchesQuery = !query.trim() || text.includes(query.trim().toLowerCase());
      const matchesCategory = category === "All Categories" || item.category === category;
      const matchesFranchise = franchise === "All Franchises" || item.franchise === franchise;
      const matchesYear = year === "All Years" || String(item.releaseYear) === year;
      return matchesQuery && matchesCategory && matchesFranchise && matchesYear;
    });
  }, [catalogRecords, category, franchise, query, year]);

  const activeItem = useMemo(
    () => catalogRecords.find((item) => item.sku === activeSku) || null,
    [activeSku, catalogRecords]
  );
  const selectedGrade = useMemo(
    () => gradedScale.find((grade) => grade.score === gradeScore) || gradedScale[2],
    [gradeScore]
  );

  function openItemDetails(item) {
    setActiveSku(item.sku);
    setActiveTab("add");
    setCondition(item.condition || "Sealed");
    setGradeScore("9.8");
    setOfferPrice(String(getCatalogOfferPrice(item.price || 0, item.condition || "Sealed", false, "9.8")));
    setIsGraded(false);
  }

  function handleConditionChange(nextCondition) {
    setCondition(nextCondition);
    if (activeItem) {
      setOfferPrice(String(getCatalogOfferPrice(activeItem.price || 0, nextCondition, isGraded, gradeScore)));
    }
  }

  function handleGradedChange(nextIsGraded) {
    setIsGraded(nextIsGraded);
    if (activeItem) {
      setOfferPrice(String(getCatalogOfferPrice(activeItem.price || 0, condition, nextIsGraded, gradeScore)));
    }
  }

  function handleGradeScoreChange(nextGradeScore) {
    setGradeScore(nextGradeScore);
    if (activeItem) {
      setOfferPrice(String(getCatalogOfferPrice(activeItem.price || 0, condition, true, nextGradeScore)));
    }
  }

  function applyActiveItem() {
    if (!activeItem) {
      return;
    }
    onApplyItem({
      ...activeItem,
      direction: "IN",
      condition: isGraded ? `${selectedGrade.score} ${selectedGrade.label}` : condition,
      gradeLevel: isGraded ? `${selectedGrade.score} ${selectedGrade.label}` : "",
      graded: isGraded,
      price: Number(offerPrice) || getCatalogOfferPrice(activeItem.price || 0, condition, isGraded, gradeScore),
    });
    onClose();
  }

  if (!isOpen) {
    return null;
  }

  return (
    <div className="txn-catalog-overlay" role="dialog" aria-modal="true" aria-label="Catalog finder">
      <div className="txn-catalog-modal">
        <div className="txn-catalog-header">
          <div>
            <h3>{activeItem ? activeItem.name : "Search Catalog"}</h3>
            <p>{activeItem ? "Review details and add this item to the transaction." : "Find an item the customer is selling to the store."}</p>
          </div>
          <button className="txn-catalog-close" onClick={onClose} type="button" aria-label="Close catalog finder">
            <X size={16} />
          </button>
        </div>

        {!activeItem && (
          <>
            <div className="txn-catalog-search-row">
              <input
                className="txn-catalog-search-input"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search collectibles or scan barcode..."
                value={query}
              />
            </div>
            <div className="txn-catalog-filter-grid">
              <label>
                Category
                <select onChange={(event) => setCategory(event.target.value)} value={category}>
                  {categoryOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label>
                Franchise
                <select onChange={(event) => setFranchise(event.target.value)} value={franchise}>
                  {franchiseOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label>
                Year
                <select onChange={(event) => setYear(event.target.value)} value={year}>
                  {yearOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="txn-catalog-grid">
              {filteredCatalog.length === 0 && (
                <p className="txn-catalog-empty">No catalog results match your filters.</p>
              )}
              {filteredCatalog.map((item) => (
                <button className="txn-catalog-card" key={item.sku} onClick={() => openItemDetails(item)} type="button">
                  <img alt={item.name} src={item.image} />
                  <div className="txn-catalog-card-content">
                    <strong>{item.name}</strong>
                    <span>{item.category} · {item.franchise}</span>
                    <span>{item.releaseYear}</span>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {activeItem && (
          <>
            <div className="txn-catalog-item-tabs">
              <button className={activeTab === "add" ? "active" : ""} onClick={() => setActiveTab("add")} type="button">Add to Transaction</button>
              <button className={activeTab === "info" ? "active" : ""} onClick={() => setActiveTab("info")} type="button">Item Info</button>
              <button className={activeTab === "sales" ? "active" : ""} onClick={() => setActiveTab("sales")} type="button">Sales List</button>
              <button className={activeTab === "avg" ? "active" : ""} onClick={() => setActiveTab("avg")} type="button">Average Breakdown</button>
            </div>

            {activeTab === "add" && (
              <div className="txn-catalog-item-pane">
                <div className="txn-catalog-item-image-wrap">
                  <img alt={activeItem.name} src={activeItem.image} />
                </div>
                <div className="txn-catalog-pricing-row">
                  <div>
                    <span>Base market value</span>
                    <strong>{money(activeItem.price)}</strong>
                  </div>
                  <div>
                    <span>Condition-adjusted offer</span>
                    <strong>{money(getCatalogOfferPrice(activeItem.price, condition, isGraded, gradeScore))}</strong>
                  </div>
                  <div>
                    <span>{isGraded ? "Selected grade" : "Selected condition"}</span>
                    <strong>{isGraded ? `${selectedGrade.score} ${selectedGrade.label}` : formatConditionLabel(condition)}</strong>
                  </div>
                </div>
                <div className="txn-catalog-item-form-grid">
                  <label>
                    Condition
                    <select disabled={isGraded} onChange={(event) => handleConditionChange(event.target.value)} value={condition}>
                      <option value="Sealed">Sealed</option>
                      <option value="NM">Near Mint</option>
                      <option value="LP">Light Play</option>
                      <option value="VG">Very Good</option>
                      <option value="G">Good</option>
                      <option value="Poor">Poor</option>
                    </select>
                  </label>
                  <label className={`txn-catalog-checkbox-row ${isGraded ? "is-active" : ""}`}>
                    <input className="txn-catalog-checkbox-input" checked={isGraded} onChange={(event) => handleGradedChange(event.target.checked)} type="checkbox" />
                    <span className="txn-catalog-checkbox-copy">
                      <strong>Graded item</strong>
                      <small>{isGraded ? "Grade-based pricing enabled" : "Use condition-based pricing"}</small>
                    </span>
                  </label>
                </div>
                {isGraded && (
                  <>
                    <label>
                      Grade level
                      <select onChange={(event) => handleGradeScoreChange(event.target.value)} value={gradeScore}>
                        {gradedScale.map((grade) => (
                          <option key={`${grade.score}-${grade.label}`} value={grade.score}>{grade.score} {grade.label}</option>
                        ))}
                      </select>
                    </label>
                    <p className="txn-catalog-note">{selectedGrade.description}</p>
                    <p className="txn-catalog-note">Grade selection overrides condition for pricing and saved item condition.</p>
                  </>
                )}
                <label>
                  Offer price ($)
                  <input onChange={(event) => setOfferPrice(event.target.value)} type="number" value={offerPrice} />
                </label>
                <div className="txn-catalog-item-actions">
                  <button className="primary-button" onClick={applyActiveItem} type="button">Add to Transaction</button>
                  <button className="secondary-button" onClick={() => setActiveSku("")} type="button">Cancel</button>
                </div>
              </div>
            )}

            {activeTab === "info" && (
              <div className="txn-catalog-info-pane">
                <article>
                  <span>Description</span>
                  <p>{activeItem.description}</p>
                </article>
                <div className="txn-catalog-info-grid">
                  <div><span>Category</span><strong>{activeItem.category}</strong></div>
                  <div><span>Subcategory</span><strong>{activeItem.subcategory}</strong></div>
                  <div><span>Franchise</span><strong>{activeItem.franchise}</strong></div>
                  <div><span>Brand / Publisher</span><strong>{activeItem.brandPublisher}</strong></div>
                  <div><span>Release year</span><strong>{activeItem.releaseYear}</strong></div>
                  <div><span>Platform / Format</span><strong>{activeItem.platformFormat}</strong></div>
                  <div><span>Series</span><strong>{activeItem.series}</strong></div>
                  <div><span>Set number</span><strong>{activeItem.setNumber}</strong></div>
                  <div><span>Piece count</span><strong>{activeItem.pieceCount}</strong></div>
                  <div><span>Fig count</span><strong>{activeItem.figCount}</strong></div>
                  <div><span>Edition</span><strong>{activeItem.edition}</strong></div>
                  <div><span>UPC / Barcode</span><strong>{activeItem.upc}</strong></div>
                </div>
              </div>
            )}

            {activeTab === "sales" && (
              <div className="txn-catalog-empty-panel">
                <strong>Sales and purchase timeline</strong>
                <p>No transaction or marketplace history found for this item.</p>
              </div>
            )}

            {activeTab === "avg" && (
              <div className="txn-catalog-empty-panel">
                <strong>Average breakdown</strong>
                <p>No records matched for the selected condition.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function SummaryPanel({
  balance,
  completionBlocked,
  hasItems,
  invoiceExpiryDate,
  isCompletingTransaction,
  isSavingInvoice,
  missingInvoiceExpiryDate,
  missingPaymentMethod,
  missingRequiredDetails,
  onCancelTransaction,
  onCompleteTransaction,
  onInvoiceExpiryDateChange,
  onPaymentMethodChange,
  onSaveInvoice,
  paymentMethod,
  requiresSellerDetails,
  taxRate,
  totalIn,
  totalOut,
}) {
  const isCustomerOwes = balance > 0;
  const isStoreOwes = balance < 0;
  const absoluteBalance = Math.abs(balance);

  return (
    <aside className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm xl:sticky xl:top-4 xl:self-start">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Summary</h2>

      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2">
          <span className="text-sm font-medium text-gray-700">Total IN</span>
          <strong className="text-lg font-semibold text-emerald-700">{money(totalIn)}</strong>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-blue-50 px-3 py-2">
          <span className="text-sm font-medium text-gray-700">Total OUT</span>
          <strong className="text-lg font-semibold text-blue-700">{money(totalOut)}</strong>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-3">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Balance</p>
        {!isCustomerOwes && !isStoreOwes && <p className="mt-1 text-2xl font-bold text-gray-700">Even: {money(0)}</p>}
        {isCustomerOwes && <p className="mt-1 text-2xl font-bold text-green-700">Customer owes {money(absoluteBalance)}</p>}
        {isStoreOwes && <p className="mt-1 text-2xl font-bold text-red-600">You owe customer {money(absoluteBalance)}</p>}
      </div>

      <label className="mt-4 block text-xs font-medium uppercase tracking-wide text-gray-500">
        Payment method
        <select
          className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none"
          onChange={(event) => onPaymentMethodChange(event.target.value)}
          value={paymentMethod}
        >
          <option value="">Select payment method</option>
          <option value="Cash">Cash</option>
          <option value="Card">Card</option>
          <option value="Store Credit">Store Credit</option>
        </select>
      </label>

      <p className="mt-2 text-xs font-medium text-gray-500">Default tax rate: {taxRate}%</p>

      <label className="mt-4 block text-xs font-medium uppercase tracking-wide text-gray-500">
        Invoice expiry date
        <input
          className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none"
          min={new Date().toISOString().slice(0, 10)}
          onChange={(event) => onInvoiceExpiryDateChange(event.target.value)}
          type="date"
          value={invoiceExpiryDate}
        />
      </label>

      <div className="mt-5 grid gap-2">
        <button className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100" onClick={onCancelTransaction} type="button">
          Cancel
        </button>
        <button className="rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-200 disabled:cursor-not-allowed disabled:bg-gray-200" disabled={isSavingInvoice} onClick={onSaveInvoice} type="button">
          {isSavingInvoice ? "Saving..." : "Save Invoice"}
        </button>
        <button
          className="rounded-lg bg-green-600 px-4 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
          disabled={completionBlocked || isCompletingTransaction}
          onClick={onCompleteTransaction}
          type="button"
        >
          {isCompletingTransaction ? "Completing..." : "Complete Transaction"}
        </button>
        {!hasItems && <p className="text-xs font-medium text-red-600">Add at least one item before completing transaction.</p>}
        {missingPaymentMethod && <p className="text-xs font-medium text-red-600">Select a payment method before completing transaction.</p>}
        {missingInvoiceExpiryDate && <p className="text-xs font-medium text-amber-700">Set invoice expiry date to enable Save Invoice.</p>}
        {requiresSellerDetails && missingRequiredDetails && (
          <p className="text-xs font-medium text-red-600">Complete transaction is locked until customer name, phone, and ID are filled.</p>
        )}
      </div>
    </aside>
  );
}

function TransactionHistoryView({ completedTransactions, pendingPrintTransactionId, setPendingPrintTransactionId }) {
  const [searchValue, setSearchValue] = useState("");
  const [modeFilter, setModeFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [actionFilter, setActionFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [expandedTransactionId, setExpandedTransactionId] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  const pendingPrintRecord = completedTransactions.find((record) => record.id === pendingPrintTransactionId) || null;

  const filteredTransactions = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    const fromBoundary = fromDate ? new Date(`${fromDate}T00:00:00`) : null;
    const toBoundary = toDate ? new Date(`${toDate}T23:59:59.999`) : null;

    const filtered = completedTransactions.filter((record) => {
      const createdAt = new Date(record.createdAt);
      const hasQueryMatch = !query
        || record.id.toLowerCase().includes(query)
        || (record.customer?.name || "").toLowerCase().includes(query)
        || (record.customer?.phone || "").toLowerCase().includes(query)
        || record.items.some((item) => item.name.toLowerCase().includes(query));

      const hasModeMatch = modeFilter === "all" || record.mode === modeFilter;
      const hasPaymentMatch = paymentFilter === "all" || (record.paymentMethod || "") === paymentFilter;
      const hasActionMatch = actionFilter === "all" || record.actionType === actionFilter;
      const hasFromDateMatch = !fromBoundary || createdAt.getTime() >= fromBoundary.getTime();
      const hasToDateMatch = !toBoundary || createdAt.getTime() <= toBoundary.getTime();

      return hasQueryMatch && hasModeMatch && hasPaymentMatch && hasActionMatch && hasFromDateMatch && hasToDateMatch;
    });

    return filtered.sort((left, right) => {
      if (sortOrder === "oldest") {
        return new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime();
      }
      if (sortOrder === "balance-high") {
        return right.totals.balance - left.totals.balance;
      }
      if (sortOrder === "balance-low") {
        return left.totals.balance - right.totals.balance;
      }
      return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
    });
  }, [actionFilter, completedTransactions, fromDate, modeFilter, paymentFilter, searchValue, sortOrder, toDate]);

  const totalInView = filteredTransactions.length;
  const totalBalance = filteredTransactions.reduce((sum, record) => sum + record.totals.balance, 0);
  const grossIn = filteredTransactions.reduce((sum, record) => sum + record.totals.totalIn, 0);
  const grossOut = filteredTransactions.reduce((sum, record) => sum + record.totals.totalOut, 0);
  const avgBalance = totalInView > 0 ? totalBalance / totalInView : 0;
  const paymentCounts = filteredTransactions.reduce(
    (counts, record) => {
      const key = record.paymentMethod || "Unknown";
      return {
        ...counts,
        [key]: (counts[key] || 0) + 1,
      };
    },
    {}
  );

  function printReceiptNow() {
    if (pendingPrintRecord) {
      printTransactionRecord(pendingPrintRecord);
    }
    setPendingPrintTransactionId("");
  }

  function printRecord(record) {
    printTransactionRecord(record);
  }

  function clearFilters() {
    setSearchValue("");
    setModeFilter("all");
    setPaymentFilter("all");
    setActionFilter("all");
    setSortOrder("newest");
    setFromDate("");
    setToDate("");
  }

  function toggleSelection(recordId) {
    setSelectedIds((current) =>
      current.includes(recordId) ? current.filter((id) => id !== recordId) : [...current, recordId]
    );
  }

  function toggleSelectAllVisible() {
    const visibleIds = filteredTransactions.map((record) => record.id);
    const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));
    if (allVisibleSelected) {
      setSelectedIds((current) => current.filter((id) => !visibleIds.includes(id)));
      return;
    }
    setSelectedIds((current) => Array.from(new Set([...current, ...visibleIds])));
  }

  function printSelected() {
    if (selectedIds.length === 0 || typeof window === "undefined") {
      return;
    }
    window.print();
  }

  function exportCsv() {
    if (filteredTransactions.length === 0 || typeof window === "undefined") {
      return;
    }

    const headers = [
      "id",
      "createdAt",
      "actionType",
      "mode",
      "paymentMethod",
      "customerName",
      "customerPhone",
      "itemsCount",
      "totalIn",
      "totalOut",
      "balance",
    ];

    const rows = filteredTransactions.map((record) => [
      record.id,
      record.createdAt,
      record.actionType,
      record.mode,
      record.paymentMethod || "",
      record.customer?.name || "",
      record.customer?.phone || "",
      String(record.items.length),
      String(record.totals.totalIn),
      String(record.totals.totalOut),
      String(record.totals.balance),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll("\"", "\"\"")}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `transaction-history-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <section className="transaction-panel transaction-history-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Record ledger</p>
          <h2>Transaction History</h2>
        </div>
        <div className="history-header-actions print-hidden">
          <button className="secondary-button" onClick={exportCsv} type="button">
            <FileText size={16} />
            Export CSV
          </button>
          <button className="secondary-button" onClick={printSelected} type="button">
            <ReceiptText size={16} />
            Print selected ({selectedIds.length})
          </button>
        </div>
      </div>

      <div className="history-stats print-hidden">
        <article className="history-stat-card">
          <span>Records in view</span>
          <strong>{totalInView}</strong>
        </article>
        <article className="history-stat-card">
          <span>Net balance</span>
          <strong>{money(totalBalance)}</strong>
        </article>
        <article className="history-stat-card">
          <span>Gross IN</span>
          <strong>{money(grossIn)}</strong>
        </article>
        <article className="history-stat-card">
          <span>Gross OUT</span>
          <strong>{money(grossOut)}</strong>
        </article>
        <article className="history-stat-card">
          <span>Average balance</span>
          <strong>{money(avgBalance)}</strong>
        </article>
      </div>

      {Object.keys(paymentCounts).length > 0 && (
        <div className="history-payment-summary print-hidden">
          {Object.entries(paymentCounts).map(([method, count]) => (
            <span key={method}>{method}: {count}</span>
          ))}
        </div>
      )}

      <div className="history-controls print-hidden">
        <label>
          Search
          <input
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="ID, customer, phone, or item"
            type="text"
            value={searchValue}
          />
        </label>
        <label>
          Mode
          <select onChange={(event) => setModeFilter(event.target.value)} value={modeFilter}>
            <option value="all">All modes</option>
            <option value="Standard">Standard</option>
            <option value="Pure Sell">Pure Sell</option>
          </select>
        </label>
        <label>
          Payment
          <select onChange={(event) => setPaymentFilter(event.target.value)} value={paymentFilter}>
            <option value="all">All methods</option>
            <option value="Cash">Cash</option>
            <option value="Card">Card</option>
            <option value="Store Credit">Store Credit</option>
          </select>
        </label>
        <label>
          Action type
          <select onChange={(event) => setActionFilter(event.target.value)} value={actionFilter}>
            <option value="all">All actions</option>
            <option value="completed">Completed</option>
            <option value="saved">Saved</option>
          </select>
        </label>
        <label>
          Date from
          <input onChange={(event) => setFromDate(event.target.value)} type="date" value={fromDate} />
        </label>
        <label>
          Date to
          <input onChange={(event) => setToDate(event.target.value)} type="date" value={toDate} />
        </label>
        <label>
          Sort
          <select onChange={(event) => setSortOrder(event.target.value)} value={sortOrder}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="balance-high">Highest balance first</option>
            <option value="balance-low">Lowest balance first</option>
          </select>
        </label>
      </div>

      <div className="history-control-actions print-hidden">
        <button className="secondary-button" onClick={clearFilters} type="button">Clear filters</button>
        <button className="secondary-button" onClick={toggleSelectAllVisible} type="button">
          {filteredTransactions.length > 0 && filteredTransactions.every((record) => selectedIds.includes(record.id))
            ? "Unselect visible"
            : "Select visible"}
        </button>
      </div>

      {pendingPrintRecord && (
        <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 print-hidden">
          <p className="text-sm font-semibold text-green-800">Transaction {pendingPrintRecord.id} completed successfully.</p>
          <p className="mt-1 text-sm text-green-700">Would you like to print the receipt now?</p>
          <div className="mt-3 flex gap-2">
            <button className="rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700" onClick={printReceiptNow} type="button">
              Print receipt
            </button>
            <button className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100" onClick={() => setPendingPrintTransactionId("")} type="button">
              Later
            </button>
          </div>
        </div>
      )}

      {completedTransactions.length === 0 && (
        <p className="text-sm text-gray-600">No completed transactions yet.</p>
      )}

      {completedTransactions.length > 0 && filteredTransactions.length === 0 && (
        <p className="text-sm text-gray-600">No transactions match your filters.</p>
      )}

      <div className="space-y-2 history-list">
        {filteredTransactions.map((record) => {
          const isExpanded = expandedTransactionId === record.id;
          const isSelected = selectedIds.includes(record.id);

          return (
            <article className={`history-row${isExpanded ? " expanded" : ""}`} key={record.id}>
              <div className="history-row-main">
                <div className="history-row-select print-hidden">
                  <input
                    aria-label={`Select ${record.id}`}
                    checked={isSelected}
                    onChange={() => toggleSelection(record.id)}
                    type="checkbox"
                  />
                </div>
                <button
                  aria-expanded={isExpanded}
                  className="history-expand-toggle"
                  onClick={() => setExpandedTransactionId((current) => (current === record.id ? "" : record.id))}
                  type="button"
                >
                  <ChevronRight size={16} className={isExpanded ? "open" : ""} />
                </button>
                <div className="history-row-cell">
                  <strong>{record.id}</strong>
                  <span>{new Date(record.createdAt).toLocaleString()}</span>
                </div>
                <span className="status">{record.mode}</span>
                <span className="history-row-cell">{record.paymentMethod || "Payment not set"}</span>
                <span className="history-row-cell">{record.items.length} items</span>
                <span className="history-row-cell">{record.customer.name || "Walk-in customer"}</span>
                <strong>{money(record.totals.balance)}</strong>
              </div>

              {isExpanded && (
                <div className="history-row-detail">
                  <div className="history-detail-grid">
                    <div>
                      <span>Customer</span>
                      <strong>{record.customer.name || "Walk-in customer"}</strong>
                      <p>{record.customer.phone || "No phone"}</p>
                      <p>{record.customer.idNumber || "No ID captured"}</p>
                    </div>
                    <div>
                      <span>Totals</span>
                      <strong>IN: {money(record.totals.totalIn)}</strong>
                      <p>OUT: {money(record.totals.totalOut)}</p>
                      <p>Balance: {money(record.totals.balance)}</p>
                    </div>
                    <div>
                      <span>Record</span>
                      <strong>Action: {record.actionType}</strong>
                      <p>Mode: {record.mode}</p>
                      <p>Payment: {record.paymentMethod || "Not set"}</p>
                    </div>
                  </div>

                  <div className="history-items-list">
                    {record.items.map((item) => (
                      <div className="history-item" key={item.id}>
                        <strong>{item.name}</strong>
                        <span>{item.direction} · {item.condition} · {money(item.price)}</span>
                      </div>
                    ))}
                  </div>

                  {record.customer?.notes && (
                    <div className="history-notes">
                      <span>Customer notes</span>
                      <p>{record.customer.notes}</p>
                    </div>
                  )}

                  <div className="history-row-actions print-hidden">
                    <button className="secondary-button" onClick={() => printRecord(record)} type="button">
                      <ReceiptText size={15} />
                      Print receipt
                    </button>
                    <button className="secondary-button" onClick={() => navigator.clipboard?.writeText(record.id)} type="button">
                      Copy ID
                    </button>
                    <button className="secondary-button" onClick={() => setExpandedTransactionId("")} type="button">
                      Collapse
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function InvoiceView({ onCompleteInvoice, onOpenInvoice, pendingPrintInvoiceId, savedInvoices, setPendingPrintInvoiceId }) {
  const [searchValue, setSearchValue] = useState("");
  const [expandedInvoiceId, setExpandedInvoiceId] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [statusFilter, setStatusFilter] = useState("all");
  const [invoiceNotice, setInvoiceNotice] = useState("");
  const pendingPrintRecord = savedInvoices.find((record) => record.id === pendingPrintInvoiceId) || null;

  const filteredInvoices = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    const filtered = savedInvoices.filter((record) => {
      if (!query) {
        return true;
      }
      return record.id.toLowerCase().includes(query) || (record.customer?.name || "").toLowerCase().includes(query);
    });

    const statusFiltered = filtered.filter((record) => {
      if (statusFilter === "all") {
        return true;
      }
      const expired = isInvoiceExpired(record.expiresAt);
      return statusFilter === "active" ? !expired : expired;
    });

    const sorted = [...statusFiltered].sort((left, right) => {
      if (sortOrder === "oldest") {
        return new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime();
      }
      if (sortOrder === "balance-high") {
        return right.totals.balance - left.totals.balance;
      }
      if (sortOrder === "balance-low") {
        return left.totals.balance - right.totals.balance;
      }
      return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
    });

    return sorted;
  }, [savedInvoices, searchValue, sortOrder, statusFilter]);

  function printInvoiceNow() {
    if (pendingPrintRecord) {
      printInvoiceRecord(pendingPrintRecord);
    }
    setPendingPrintInvoiceId("");
  }

  function queueInvoicePrint(invoiceId) {
    setPendingPrintInvoiceId(invoiceId);
  }

  function completeInvoice(invoiceId) {
    const message = onCompleteInvoice(invoiceId);
    if (message) {
      setInvoiceNotice(message);
    } else {
      setInvoiceNotice("");
    }
  }

  return (
    <section className="transaction-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Saved invoices</p>
          <h2>Invoice</h2>
        </div>
      </div>

      <label className="mb-4 block text-xs font-medium uppercase tracking-wide text-gray-500">
        Find invoice
        <input
          className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Search by invoice number or customer"
          value={searchValue}
        />
      </label>

      <div className="mb-4 grid gap-3 md:grid-cols-2">
        <label className="block text-xs font-medium uppercase tracking-wide text-gray-500">
          Sort invoices
          <select
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none"
            onChange={(event) => setSortOrder(event.target.value)}
            value={sortOrder}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="balance-high">Highest balance first</option>
            <option value="balance-low">Lowest balance first</option>
          </select>
        </label>

        <label className="block text-xs font-medium uppercase tracking-wide text-gray-500">
          Filter by status
          <select
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none"
            onChange={(event) => setStatusFilter(event.target.value)}
            value={statusFilter}
          >
            <option value="all">All invoices</option>
            <option value="active">Active only</option>
            <option value="expired">Expired only</option>
          </select>
        </label>
      </div>

      {invoiceNotice && (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-medium text-amber-800">
          {invoiceNotice}
        </div>
      )}

      {pendingPrintRecord && (
        <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-3">
          <p className="text-sm font-semibold text-blue-800">Invoice {pendingPrintRecord.id} saved successfully.</p>
          <p className="mt-1 text-sm text-blue-700">Would you like to print this invoice now?</p>
          <div className="mt-3 flex gap-2">
            <button className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700" onClick={printInvoiceNow} type="button">
              Print invoice
            </button>
            <button className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100" onClick={() => setPendingPrintInvoiceId("")} type="button">
              Later
            </button>
          </div>
        </div>
      )}

      {savedInvoices.length === 0 && (
        <p className="text-sm text-gray-600">No saved invoices yet.</p>
      )}

      {savedInvoices.length > 0 && filteredInvoices.length === 0 && (
        <p className="text-sm text-gray-600">No invoices match that search.</p>
      )}

      <div className="space-y-2">
        {filteredInvoices.map((record) => {
          const invoiceExpired = isInvoiceExpired(record.expiresAt);
          return (
          <article
            className="cursor-pointer rounded-lg border border-gray-200 bg-white p-3 transition hover:border-blue-300 hover:shadow-sm"
            key={record.id}
            onClick={() => setExpandedInvoiceId((current) => (current === record.id ? "" : record.id))}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setExpandedInvoiceId((current) => (current === record.id ? "" : record.id));
              }
            }}
            role="button"
            tabIndex={0}
          >
            <div className="inventory-row border-none p-0">
              <div>
                <strong>{record.id}</strong>
                <span>
                  {new Date(record.createdAt).toLocaleString()} · {record.items.length} items · {record.paymentMethod || "Payment not set"} · Expires {formatInvoiceDate(record.expiresAt)}
                </span>
              </div>
              <span className="status">{record.mode}</span>
              <span>{record.customer.name || "Walk-in customer"}</span>
              <strong>{money(record.totals.balance)}</strong>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                    record.actionType === "saved" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
                  }`}
                >
                  {record.actionType === "saved" ? "Saved" : "Completed"}
                </span>
                <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${invoiceExpired ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`}>
                  {invoiceExpired ? "Expired" : "Active"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                  onClick={(event) => {
                    event.stopPropagation();
                    setExpandedInvoiceId((current) => (current === record.id ? "" : record.id));
                  }}
                  type="button"
                >
                  {expandedInvoiceId === record.id ? "Hide details" : "View details"}
                </button>
                <button
                  className="rounded-lg border border-blue-300 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                  onClick={(event) => {
                    event.stopPropagation();
                    printInvoiceRecord(record);
                  }}
                  type="button"
                >
                  Print
                </button>
                <button
                  className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                  onClick={(event) => {
                    event.stopPropagation();
                    onOpenInvoice(record.id);
                  }}
                  type="button"
                >
                  Reopen in Transaction
                </button>
                <button
                  className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-700"
                  onClick={(event) => {
                    event.stopPropagation();
                    completeInvoice(record.id);
                  }}
                  disabled={invoiceExpired}
                  type="button"
                >
                  Complete
                </button>
              </div>
            </div>

            {expandedInvoiceId === record.id && (
              <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Customer</p>
                <p className="mt-1 text-sm text-gray-700">
                  {record.customer.name || "Walk-in customer"} · {record.customer.phone || "No phone"} · {record.customer.idNumber || "No ID"}
                </p>
                <p className="mt-1 text-sm text-gray-700">Expiry: {formatInvoiceDate(record.expiresAt)}{invoiceExpired ? " (expired)" : ""}</p>
                {record.customer.notes && (
                  <p className="mt-1 text-sm text-gray-600">Notes: {record.customer.notes}</p>
                )}

                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-500">Items</p>
                <div className="mt-2 space-y-1">
                  {record.items.map((item) => (
                    <div className="flex items-center justify-between text-sm text-gray-700" key={`${record.id}-${item.id}`}>
                      <span>{item.name} · {item.direction} · {item.condition}</span>
                      <strong>{money(item.price)}</strong>
                    </div>
                  ))}
                </div>

                <div className="mt-3 grid gap-1 text-sm text-gray-700 sm:grid-cols-3">
                  <p>Total IN: <strong>{money(record.totals.totalIn)}</strong></p>
                  <p>Total OUT: <strong>{money(record.totals.totalOut)}</strong></p>
                  <p>Balance: <strong>{money(record.totals.balance)}</strong></p>
                </div>
              </div>
            )}
          </article>
          );
        })}
      </div>
    </section>
  );
}

function PlaceholderSection({ title, description }) {
  return (
    <section className="transaction-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Workspace section</p>
          <h2>{title}</h2>
        </div>
      </div>
      <p>{description}</p>
    </section>
  );
}

function SettingsView({ onResetDemoData, onSaveSettings, settings }) {
  const [draft, setDraft] = useState(settings);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  function updateSection(section, field, value) {
    setDraft((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));
  }

  function handleSave(event) {
    event.preventDefault();
    if (!draft.store.name.trim()) {
      setError("Store name is required.");
      return;
    }
    if (Number(draft.receipt.expiryDays) <= 0) {
      setError("Invoice expiry days must be greater than zero.");
      return;
    }
    if (Number(draft.compliance.taxRate) < 0 || Number(draft.compliance.taxRate) > 100) {
      setError("Tax rate must be between 0 and 100.");
      return;
    }

    onSaveSettings({
      store: {
        ...draft.store,
        name: draft.store.name.trim(),
      },
      receipt: {
        ...draft.receipt,
        expiryDays: Math.max(1, Number(draft.receipt.expiryDays) || 1),
      },
      compliance: {
        ...draft.compliance,
        taxRate: Math.max(0, Math.min(100, Number(draft.compliance.taxRate) || 0)),
      },
      inventoryDefaults: {
        ...draft.inventoryDefaults,
      },
    });
    setError("");
    setNotice("Settings saved for this session.");
  }

  function handleCancel() {
    setDraft(settings);
    setError("");
    setNotice("");
  }

  function handleResetData() {
    onResetDemoData();
    setDraft(settings);
    setError("");
    setNotice("Demo data reset to seed state. Settings were kept.");
    setShowResetConfirm(false);
  }

  return (
    <section className="transaction-panel settings-view">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Core settings</p>
          <h2>Store configuration</h2>
        </div>
      </div>

      {notice && (
        <div className="sales-events-banner">
          <span>{notice}</span>
          <button className="secondary-button" onClick={() => setNotice("")} type="button">Dismiss</button>
        </div>
      )}

      <form className="sales-events-create-panel settings-panel" onSubmit={handleSave}>
        <div className="settings-group">
          <div>
            <p className="eyebrow">Store profile</p>
            <h3>Identity and location</h3>
          </div>
          <div className="sales-events-create-grid">
            <label>
              Store name
              <input value={draft.store.name} onChange={(event) => updateSection("store", "name", event.target.value)} />
            </label>
            <label>
              Location bucket
              <select value={draft.store.locationBucket} onChange={(event) => updateSection("store", "locationBucket", event.target.value)}>
                {locationBuckets.map((bucket) => <option key={bucket} value={bucket}>{bucket}</option>)}
              </select>
            </label>
            <label>
              Phone
              <input value={draft.store.phone} onChange={(event) => updateSection("store", "phone", event.target.value)} placeholder="Optional" />
            </label>
          </div>
        </div>

        <div className="settings-group">
          <div>
            <p className="eyebrow">Receipt defaults</p>
            <h3>Invoice and note behavior</h3>
          </div>
          <div className="sales-events-create-grid">
            <label>
              Invoice expiry days
              <input type="number" min="1" value={draft.receipt.expiryDays} onChange={(event) => updateSection("receipt", "expiryDays", event.target.value)} />
            </label>
            <label>
              Include notes on new transactions
              <select value={draft.receipt.includeNotes ? "yes" : "no"} onChange={(event) => updateSection("receipt", "includeNotes", event.target.value === "yes")}>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
            <label className="sales-events-notes">
              Header text
              <textarea rows={2} value={draft.receipt.headerText} onChange={(event) => updateSection("receipt", "headerText", event.target.value)} />
            </label>
            <label className="sales-events-notes">
              Footer text
              <textarea rows={2} value={draft.receipt.footerText} onChange={(event) => updateSection("receipt", "footerText", event.target.value)} />
            </label>
          </div>
        </div>

        <div className="settings-group">
          <div>
            <p className="eyebrow">Compliance and tax</p>
            <h3>Policy defaults</h3>
          </div>
          <div className="sales-events-create-grid">
            <label>
              Require ID for buy-in
              <select value={draft.compliance.requireId ? "yes" : "no"} onChange={(event) => updateSection("compliance", "requireId", event.target.value === "yes")}>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </label>
            <label>
              Tax rate %
              <input type="number" min="0" max="100" step="0.1" value={draft.compliance.taxRate} onChange={(event) => updateSection("compliance", "taxRate", event.target.value)} />
            </label>
            <label className="sales-events-notes">
              Compliance notice
              <textarea rows={2} value={draft.compliance.noticeText} onChange={(event) => updateSection("compliance", "noticeText", event.target.value)} />
            </label>
          </div>
        </div>

        <div className="settings-group">
          <div>
            <p className="eyebrow">Inventory defaults</p>
            <h3>Intake defaults</h3>
          </div>
          <div className="sales-events-create-grid">
            <label>
              Default condition
              <input value={draft.inventoryDefaults.condition} onChange={(event) => updateSection("inventoryDefaults", "condition", event.target.value)} />
            </label>
            <label>
              Default intake location
              <input value={draft.inventoryDefaults.location} onChange={(event) => updateSection("inventoryDefaults", "location", event.target.value)} />
            </label>
          </div>
        </div>

        {error && <p className="sales-events-error">{error}</p>}
        <div className="sales-events-create-actions">
          <button className="secondary-button" onClick={() => setShowResetConfirm(true)} type="button">Reset demo data</button>
          <button className="secondary-button" onClick={handleCancel} type="button">Cancel</button>
          <button className="primary-button" type="submit">Save settings</button>
        </div>
      </form>

      {showResetConfirm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-4 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900">Reset demo data?</h3>
            <p className="mt-2 text-sm text-gray-600">
              This will reset inventory, invoices, transactions, events, and push logs to seed values for a fresh demo run.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button className="secondary-button" onClick={() => setShowResetConfirm(false)} type="button">Cancel</button>
              <button className="primary-button" onClick={handleResetData} type="button">Confirm reset</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function SalesEventsView({
  completedTransactions,
  eventPushLogs,
  events,
  followers,
  inventoryItems,
  onOpenCatalog,
  onOpenCollectorNetwork,
  onOpenHistory,
  onOpenInventory,
  requests,
  setEventPushLogs,
  setSalesEvents,
  storeProfile,
}) {
  const [activeTab, setActiveTab] = useState("Active");
  const [query, setQuery] = useState("");
  const [bucketFilter, setBucketFilter] = useState("All buckets");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [sortBy, setSortBy] = useState("date");
  const [expandedEventId, setExpandedEventId] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createError, setCreateError] = useState("");
  const [pushNotice, setPushNotice] = useState("");
  const [createDraft, setCreateDraft] = useState({
    name: "",
    startDate: "",
    endDate: "",
    locationBucket: storeProfile.locationBucket,
    categoryFocus: "Cards",
    promoTag: "",
    notes: "",
  });

  const eventLogsById = useMemo(() => {
    return eventPushLogs.reduce((grouped, entry) => {
      if (!grouped[entry.eventId]) {
        grouped[entry.eventId] = [];
      }
      grouped[entry.eventId].push(entry);
      return grouped;
    }, {});
  }, [eventPushLogs]);

  const eventMetrics = useMemo(() => {
    return events.map((event) => {
      const displayStatus = deriveEventStatus(event.startDate, event.endDate);
      const start = new Date(`${event.startDate}T00:00:00`);
      const end = new Date(`${event.endDate}T23:59:59`);
      const eventTransactions = completedTransactions.filter((record) => {
        const createdAt = new Date(record.createdAt);
        return createdAt >= start && createdAt <= end;
      });

      const transactionCount = eventTransactions.length;
      const grossOut = eventTransactions.reduce((sum, record) => sum + record.totals.totalOut, 0);
      const grossIn = eventTransactions.reduce((sum, record) => sum + record.totals.totalIn, 0);
      const net = grossOut - grossIn;
      const conversionRate = transactionCount > 0 ? Math.round((eventTransactions.filter((record) => record.totals.totalOut > 0).length / transactionCount) * 100) : 0;

      const matchedInventory = inventoryItems.filter((item) => inferCategoryFromName(item.title) === event.categoryFocus);
      const inStockUnits = matchedInventory.filter((item) => item.status === "In stock").reduce((sum, item) => sum + (item.qty ?? 1), 0);
      const matchedValue = matchedInventory.reduce((sum, item) => sum + item.price * (item.qty ?? 1), 0);

      const eventRequests = requests.filter(
        (request) => request.locationBucket === event.locationBucket && request.category === event.categoryFocus
      );
      const highUrgencyDemand = eventRequests.filter((request) => request.urgency === "High").length;
      const eventDeliveries = eventLogsById[event.eventId] || [];

      return {
        ...event,
        conversionRate,
        displayStatus,
        grossIn,
        grossOut,
        highUrgencyDemand,
        inStockUnits,
        matchedValue,
        net,
        pushDeliveryCount: eventDeliveries.length,
        pushState: event.pushState || "Not pushed",
        transactionCount,
      };
    });
  }, [completedTransactions, eventLogsById, events, inventoryItems, requests]);

  const activeCount = eventMetrics.filter((event) => event.displayStatus === "Active").length;
  const upcomingCount = eventMetrics.filter((event) => event.displayStatus === "Upcoming").length;
  const pastCount = eventMetrics.filter((event) => event.displayStatus === "Past").length;
  const totalUrgentDemand = eventMetrics.reduce((sum, event) => sum + event.highUrgencyDemand, 0);

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const revenuePulse = useMemo(() => {
    const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return Array.from({ length: 7 }, (_, index) => {
      const day = new Date(sevenDaysAgo);
      day.setDate(sevenDaysAgo.getDate() + index);
      const start = new Date(day);
      start.setHours(0, 0, 0, 0);
      const end = new Date(day);
      end.setHours(23, 59, 59, 999);
      const total = completedTransactions
        .filter((record) => {
          const createdAt = new Date(record.createdAt);
          return createdAt >= start && createdAt <= end;
        })
        .reduce((sum, record) => sum + record.totals.totalOut, 0);
      return { dayKey: day.toISOString().slice(0, 10), label: dayLabels[day.getDay()], total };
    });
  }, [completedTransactions, sevenDaysAgo]);

  const pulsePeak = Math.max(...revenuePulse.map((entry) => entry.total), 1);
  const pulseRevenue = revenuePulse.reduce((sum, entry) => sum + entry.total, 0);

  const bucketOptions = useMemo(() => {
    const values = Array.from(new Set(events.map((event) => event.locationBucket)));
    return ["All buckets", ...values];
  }, [events]);

  const categoryOptions = useMemo(() => {
    const values = Array.from(new Set(events.map((event) => event.categoryFocus)));
    return ["All categories", ...values];
  }, [events]);

  const createLocationOptions = useMemo(() => {
    const values = Array.from(new Set([storeProfile.locationBucket, ...locationBuckets]));
    return values;
  }, [storeProfile.locationBucket]);

  const createCategoryOptions = ["Cards", "Comics", "Games", "Movies", "Other"];

  const filteredEvents = useMemo(() => {
    let items = eventMetrics.filter((event) => {
      const matchesTab = event.displayStatus === activeTab;
      const matchesBucket = bucketFilter === "All buckets" || event.locationBucket === bucketFilter;
      const matchesCategory = categoryFilter === "All categories" || event.categoryFocus === categoryFilter;
      const searchText = `${event.name} ${event.categoryFocus} ${event.promoTag} ${event.notes || ""}`.toLowerCase();
      const matchesQuery = !query || searchText.includes(query.toLowerCase());
      return matchesTab && matchesBucket && matchesCategory && matchesQuery;
    });

    if (sortBy === "date") {
      items = [...items].sort((left, right) => new Date(left.startDate) - new Date(right.startDate));
    }
    if (sortBy === "revenue-high") {
      items = [...items].sort((left, right) => right.grossOut - left.grossOut);
    }
    if (sortBy === "demand-high") {
      items = [...items].sort((left, right) => right.highUrgencyDemand - left.highUrgencyDemand);
    }
    if (sortBy === "conversion") {
      items = [...items].sort((left, right) => right.conversionRate - left.conversionRate);
    }
    return items;
  }, [activeTab, bucketFilter, categoryFilter, eventMetrics, query, sortBy]);

  function resetCreateDraft() {
    setCreateDraft({
      name: "",
      startDate: "",
      endDate: "",
      locationBucket: storeProfile.locationBucket,
      categoryFocus: "Cards",
      promoTag: "",
      notes: "",
    });
  }

  function handleCreateEvent(event) {
    event.preventDefault();
    const name = createDraft.name.trim();
    if (!name || !createDraft.startDate || !createDraft.endDate || !createDraft.locationBucket || !createDraft.categoryFocus) {
      setCreateError("Name, dates, location, and category are required.");
      return;
    }
    if (new Date(`${createDraft.endDate}T00:00:00`) < new Date(`${createDraft.startDate}T00:00:00`)) {
      setCreateError("End date cannot be before start date.");
      return;
    }

    const now = new Date().toISOString();
    const createdEvent = {
      eventId: `evt-${Date.now().toString().slice(-6)}`,
      name,
      startDate: createDraft.startDate,
      endDate: createDraft.endDate,
      status: deriveEventStatus(createDraft.startDate, createDraft.endDate),
      locationBucket: createDraft.locationBucket,
      categoryFocus: createDraft.categoryFocus,
      promoTag: createDraft.promoTag.trim() || "No promo tag",
      notes: createDraft.notes.trim(),
      createdAt: now,
      createdBy: "Store manager",
      pushState: "Not pushed",
      pushedAt: "",
      pushedCount: 0,
      pushRuns: 0,
    };

    setSalesEvents((current) => [createdEvent, ...current]);
    setActiveTab(createdEvent.status);
    setExpandedEventId(createdEvent.eventId);
    setShowCreateForm(false);
    setCreateError("");
    resetCreateDraft();
  }

  function pushEventToFollowers(eventId, eventName) {
    if (followers.length === 0) {
      setPushNotice("No followers available to receive this event push.");
      return;
    }

    const deliveredAt = new Date().toISOString();
    setSalesEvents((current) =>
      current.map((entry) =>
        entry.eventId === eventId
          ? {
              ...entry,
              pushState: "Sent",
              pushedAt: deliveredAt,
              pushedCount: followers.length,
              pushRuns: (entry.pushRuns || 0) + 1,
            }
          : entry
      )
    );

    const newLogEntries = followers.map((follower, index) => ({
      pushId: `push-${eventId}-${Date.now()}-${index + 1}`,
      eventId,
      followerId: follower.followerId,
      followerName: follower.followerName,
      followerType: follower.followerType,
      locationBucket: follower.preferredBucket,
      status: "Delivered",
      deliveredAt,
    }));

    setEventPushLogs((current) => [...newLogEntries, ...current]);
    setPushNotice(`Pushed "${eventName}" to ${followers.length} followers.`);
    setExpandedEventId(eventId);
  }

  return (
    <div className="dashboard-grid sales-events-view">
      <section className="metric-band sales-events-kpis">
        <Metric icon={Tag} label="Active events" value={activeCount} note={`${upcomingCount} upcoming · ${pastCount} past`} />
        <Metric icon={CircleDollarSign} label="7-day event revenue" value={money(pulseRevenue)} note="Gross OUT in last 7 days" />
        <Metric icon={Gauge} label="Urgent demand" value={totalUrgentDemand} note="High urgency requests across event focus" />
        <Metric icon={UsersRound} label="Followers" value={followers.length} note="Push recipients in this session" />
      </section>

      <section className="transaction-panel sales-events-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Promotion management</p>
            <h2>Sales and events command view</h2>
          </div>
          <div className="sales-events-actions">
            <button className="secondary-button" onClick={onOpenCatalog} type="button">
              <BookOpen size={16} />
              Open catalog
            </button>
            <button className="secondary-button" onClick={onOpenHistory} type="button">
              <History size={16} />
              Transaction history
            </button>
            <button className="secondary-button" onClick={onOpenCollectorNetwork} type="button">
              <UsersRound size={16} />
              Collector network
            </button>
            <button className="primary-button" onClick={() => setShowCreateForm((current) => !current)} type="button">
              <Plus size={16} />
              {showCreateForm ? "Close form" : "Create event"}
            </button>
          </div>
        </div>

        {pushNotice && (
          <div className="sales-events-banner">
            <span>{pushNotice}</span>
            <button className="secondary-button" onClick={() => setPushNotice("")} type="button">
              Dismiss
            </button>
          </div>
        )}

        {showCreateForm && (
          <form className="sales-events-create-panel" onSubmit={handleCreateEvent}>
            <div className="sales-events-create-grid">
              <label>
                Event name
                <input
                  value={createDraft.name}
                  onChange={(event) => setCreateDraft({ ...createDraft, name: event.target.value })}
                  placeholder="Weekend Comic Spotlight"
                />
              </label>
              <label>
                Start date
                <input
                  type="date"
                  value={createDraft.startDate}
                  onChange={(event) => setCreateDraft({ ...createDraft, startDate: event.target.value })}
                />
              </label>
              <label>
                End date
                <input
                  type="date"
                  value={createDraft.endDate}
                  onChange={(event) => setCreateDraft({ ...createDraft, endDate: event.target.value })}
                />
              </label>
              <label>
                Location bucket
                <select
                  value={createDraft.locationBucket}
                  onChange={(event) => setCreateDraft({ ...createDraft, locationBucket: event.target.value })}
                >
                  {createLocationOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label>
                Category focus
                <select
                  value={createDraft.categoryFocus}
                  onChange={(event) => setCreateDraft({ ...createDraft, categoryFocus: event.target.value })}
                >
                  {createCategoryOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label>
                Promo tag
                <input
                  value={createDraft.promoTag}
                  onChange={(event) => setCreateDraft({ ...createDraft, promoTag: event.target.value })}
                  placeholder="Bundle 3 get 1"
                />
              </label>
              <label className="sales-events-notes">
                Notes
                <textarea
                  rows={2}
                  value={createDraft.notes}
                  onChange={(event) => setCreateDraft({ ...createDraft, notes: event.target.value })}
                  placeholder="What is the event goal and merchandising angle?"
                />
              </label>
            </div>
            {createError && <p className="sales-events-error">{createError}</p>}
            <div className="sales-events-create-actions">
              <button className="secondary-button" onClick={() => { setShowCreateForm(false); setCreateError(""); }} type="button">
                Cancel
              </button>
              <button className="primary-button" type="submit">
                Save event
              </button>
            </div>
          </form>
        )}

        <div className="collector-tabs sales-events-tabs" role="tablist" aria-label="Sales event status tabs">
          <button className={activeTab === "Active" ? "active" : ""} onClick={() => setActiveTab("Active")} type="button">
            Active ({activeCount})
          </button>
          <button className={activeTab === "Upcoming" ? "active" : ""} onClick={() => setActiveTab("Upcoming")} type="button">
            Upcoming ({upcomingCount})
          </button>
          <button className={activeTab === "Past" ? "active" : ""} onClick={() => setActiveTab("Past")} type="button">
            Past ({pastCount})
          </button>
        </div>

        <div className="collector-controls sales-events-controls">
          <div className="search-box">
            <Search size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search event name, promo, notes" />
          </div>
          <select value={bucketFilter} onChange={(event) => setBucketFilter(event.target.value)}>
            {bucketOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
            {categoryOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="date">Sort: Start date</option>
            <option value="revenue-high">Sort: Revenue high-low</option>
            <option value="demand-high">Sort: Demand high-low</option>
            <option value="conversion">Sort: Conversion high-low</option>
          </select>
        </div>

        <div className="sales-events-list">
          {filteredEvents.length === 0 && <p className="collector-empty">No events match the current status and filters.</p>}

          {filteredEvents.map((event) => {
            const isExpanded = expandedEventId === event.eventId;
            const eventPushLogsForCard = eventLogsById[event.eventId] || [];
            return (
              <article className="collector-request-card sales-event-card" key={event.eventId}>
                <button className="sales-event-summary" onClick={() => setExpandedEventId((current) => (current === event.eventId ? "" : event.eventId))} type="button">
                  <div className="collector-request-top">
                    <div className="collector-request-id">
                      <strong>{event.name}</strong>
                      <span>{event.startDate} to {event.endDate} · {event.locationBucket}</span>
                    </div>
                    <div className="sales-event-badges">
                      <span className={`collector-urgency ${event.highUrgencyDemand > 1 ? "high" : event.highUrgencyDemand === 1 ? "medium" : "low"}`}>
                        {event.displayStatus}
                      </span>
                      <span className={`event-push-badge ${event.pushState === "Sent" ? "sent" : "pending"}`}>
                        {event.pushState}
                      </span>
                    </div>
                  </div>

                  <div className="sales-event-grid">
                    <div>
                      <span>Category focus</span>
                      <strong>{event.categoryFocus}</strong>
                    </div>
                    <div>
                      <span>Promo tag</span>
                      <strong>{event.promoTag}</strong>
                    </div>
                    <div>
                      <span>Gross OUT</span>
                      <strong>{money(event.grossOut)}</strong>
                    </div>
                    <div>
                      <span>Conversion</span>
                      <strong>{event.conversionRate}%</strong>
                    </div>
                  </div>
                </button>

                <div className="sales-event-row-actions">
                  <button className="secondary-button" onClick={() => pushEventToFollowers(event.eventId, event.name)} type="button">
                    <UsersRound size={15} />
                    Push to followers
                  </button>
                  <button className="secondary-button" onClick={onOpenInventory} type="button">
                    <Boxes size={15} />
                    Open inventory
                  </button>
                </div>

                {isExpanded && (
                  <div className="sales-event-details">
                    <p>{event.notes}</p>
                    <div className="sales-event-detail-grid">
                      <div>
                        <span>Transactions</span>
                        <strong>{event.transactionCount}</strong>
                      </div>
                      <div>
                        <span>Net flow</span>
                        <strong>{money(event.net)}</strong>
                      </div>
                      <div>
                        <span>In-stock units (focus)</span>
                        <strong>{event.inStockUnits}</strong>
                      </div>
                      <div>
                        <span>Matched inventory value</span>
                        <strong>{money(event.matchedValue)}</strong>
                      </div>
                      <div>
                        <span>High urgency demand</span>
                        <strong>{event.highUrgencyDemand}</strong>
                      </div>
                      <div>
                        <span>Pushed recipients</span>
                        <strong>{event.pushedCount || 0}</strong>
                      </div>
                    </div>
                    <p className="sales-event-meta">
                      {event.pushState === "Sent"
                        ? `Last push: ${new Date(event.pushedAt).toLocaleString()} · Runs: ${event.pushRuns || 0}`
                        : "This event has not been pushed to followers yet."}
                    </p>
                    <div className="sales-event-delivery-list">
                      <strong>Follower delivery log</strong>
                      {eventPushLogsForCard.length === 0 && <p>No push log entries yet.</p>}
                      {eventPushLogsForCard.slice(0, 8).map((entry) => (
                        <div className="sales-event-delivery-row" key={entry.pushId}>
                          <span>{entry.followerName} · {entry.followerType}</span>
                          <span>{entry.locationBucket || "Unknown bucket"} · {entry.status}</span>
                          <strong>{new Date(entry.deliveredAt).toLocaleTimeString()}</strong>
                        </div>
                      ))}
                    </div>
                    <div className="sales-event-actions">
                      <button className="secondary-button" onClick={onOpenHistory} type="button">
                        <History size={15} />
                        View history
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="inventory-panel sales-events-pulse">
        <div className="section-heading">
          <div>
            <p className="eyebrow">7-day pulse</p>
            <h2>Revenue trend and focus inventory</h2>
          </div>
          <button className="secondary-button" onClick={onOpenInventory} type="button">
            <Filter size={16} />
            Open inventory lane
          </button>
        </div>

        <div className="storedesk-revenue-bars">
          {revenuePulse.map((entry) => (
            <div className="storedesk-revenue-day" key={entry.dayKey}>
              <div className="bar-track">
                <i style={{ height: `${Math.max(8, Math.round((entry.total / pulsePeak) * 100))}%` }} />
              </div>
              <div>
                <strong>{entry.label}</strong>
                <span>{money(entry.total)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StoreDesk({
  completedTransactions,
  inventoryItems,
  onGoToTransaction,
  onOpenInventory,
  totalCost,
  totalInventoryValue,
}) {
  const totalUnits = inventoryItems.reduce((sum, item) => sum + (item.qty ?? 1), 0);
  const inStockUnits = inventoryItems.filter((item) => item.status === "In stock").reduce((sum, item) => sum + (item.qty ?? 1), 0);
  const holdUnits = inventoryItems.filter((item) => item.status === "Hold").reduce((sum, item) => sum + (item.qty ?? 1), 0);
  const needsCatalogUnits = inventoryItems.filter((item) => item.status === "Needs catalog").reduce((sum, item) => sum + (item.qty ?? 1), 0);
  const projectedMargin = totalInventoryValue - totalCost;
  const marginRate = totalCost > 0 ? Math.round((projectedMargin / totalCost) * 100) : 0;

  const now = new Date();
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);
  const todayEnd = new Date(now);
  todayEnd.setHours(23, 59, 59, 999);
  const todayTransactions = completedTransactions.filter((record) => {
    const createdAt = new Date(record.createdAt);
    return createdAt >= todayStart && createdAt <= todayEnd;
  });
  const recent24hCount = completedTransactions.filter((record) => {
    const createdAt = new Date(record.createdAt).getTime();
    return now.getTime() - createdAt <= 24 * 60 * 60 * 1000;
  }).length;

  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(now.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const recentWeekTransactions = completedTransactions.filter((record) => new Date(record.createdAt) >= sevenDaysAgo);
  const grossOut7d = recentWeekTransactions.reduce((sum, record) => sum + record.totals.totalOut, 0);
  const grossIn7d = recentWeekTransactions.reduce((sum, record) => sum + record.totals.totalIn, 0);
  const net7d = grossOut7d - grossIn7d;

  const revenueTrend = useMemo(() => {
    const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return Array.from({ length: 7 }, (_, index) => {
      const day = new Date(sevenDaysAgo);
      day.setDate(sevenDaysAgo.getDate() + index);
      const start = new Date(day);
      start.setHours(0, 0, 0, 0);
      const end = new Date(day);
      end.setHours(23, 59, 59, 999);

      const total = completedTransactions
        .filter((record) => {
          const createdAt = new Date(record.createdAt);
          return createdAt >= start && createdAt <= end;
        })
        .reduce((sum, record) => sum + record.totals.totalOut, 0);

      return {
        dayKey: day.toISOString().slice(0, 10),
        label: dayLabels[day.getDay()],
        total,
      };
    });
  }, [completedTransactions, sevenDaysAgo]);

  const peakDayRevenue = Math.max(...revenueTrend.map((entry) => entry.total), 1);

  const catalogReadiness = totalUnits > 0 ? Math.round(((totalUnits - needsCatalogUnits) / totalUnits) * 100) : 100;
  const shelfAvailability = totalUnits > 0 ? Math.round((inStockUnits / totalUnits) * 100) : 100;
  const holdExposure = totalUnits > 0 ? Math.round((holdUnits / totalUnits) * 100) : 0;
  const throughputScore = Math.min(100, recentWeekTransactions.length * 10);
  const marginScore = Math.max(0, Math.min(100, marginRate + 50));

  const healthScore = Math.max(
    0,
    Math.min(
      100,
      Math.round((catalogReadiness * 0.28) + (shelfAvailability * 0.24) + (throughputScore * 0.2) + (marginScore * 0.28) - (holdExposure * 0.18))
    )
  );
  const healthTone = healthScore >= 80 ? "good" : healthScore >= 60 ? "watch" : "risk";

  const riskItems = [];
  if (needsCatalogUnits > 0) {
    riskItems.push({
      key: "catalog",
      severity: "high",
      title: "Catalog backlog",
      detail: `${needsCatalogUnits} unit${needsCatalogUnits === 1 ? "" : "s"} still missing standardized catalog linkage.`,
      actionLabel: "Open inventory",
      onClick: () => onOpenInventory("inventory"),
    });
  }
  if (holdExposure >= 25) {
    riskItems.push({
      key: "hold",
      severity: "medium",
      title: "High hold exposure",
      detail: `${holdExposure}% of units are on hold, which can delay turnover.`,
      actionLabel: "Review holds",
      onClick: () => onOpenInventory("inventory"),
    });
  }
  if (todayTransactions.length === 0) {
    riskItems.push({
      key: "throughput",
      severity: "medium",
      title: "No completed transactions today",
      detail: "Run a quick floor check and start the next transaction from desk.",
      actionLabel: "Start transaction",
      onClick: onGoToTransaction,
    });
  }
  if (riskItems.length === 0) {
    riskItems.push({
      key: "healthy",
      severity: "good",
      title: "Operations stable",
      detail: "No immediate risk signals detected from current desk metrics.",
      actionLabel: "Open inventory",
      onClick: () => onOpenInventory("inventory"),
    });
  }

  const highestValueSku = [...inventoryItems]
    .sort((left, right) => (right.price * (right.qty ?? 1)) - (left.price * (left.qty ?? 1)))
    .slice(0, 4);

  const atRiskSku = [...inventoryItems]
    .filter((item) => item.status === "Hold" || item.status === "Needs catalog")
    .sort((left, right) => (right.qty ?? 1) - (left.qty ?? 1))
    .slice(0, 4);

  return (
    <div className="dashboard-grid storedesk-health-grid">
      <section className="metric-band">
        <Metric icon={ShieldCheck} label="Store health" value={`${healthScore}%`} note={healthTone === "good" ? "Healthy operating profile" : healthTone === "watch" ? "Watchlist signals present" : "Risk state needs action"} />
        <Metric icon={CircleDollarSign} label="Inventory value" value={money(totalInventoryValue)} note={`${money(projectedMargin)} projected margin (${marginRate}%)`} />
        <Metric icon={ReceiptText} label="Today's transactions" value={todayTransactions.length} note={`${recent24hCount} completed in the last 24h`} />
        <Metric icon={Gauge} label="7-day net" value={money(net7d)} note={`${money(grossOut7d)} out / ${money(grossIn7d)} in`} />
      </section>

      <section className="transaction-panel storedesk-health-layout">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Store health</p>
            <h2>Operations cockpit</h2>
          </div>
          <div className="storedesk-header-actions">
            <button className="secondary-button" onClick={onGoToTransaction} type="button">
              <ReceiptText size={16} />
              New transaction
            </button>
            <button className="secondary-button" onClick={() => onOpenInventory("inventory")} type="button">
              <Boxes size={16} />
              Inventory drilldown
            </button>
          </div>
        </div>

        <div className="storedesk-health-kpis">
          <div className="storedesk-health-card">
            <h3>Readiness</h3>
            <div className="health-bars">
              <div>
                <span>Catalog readiness</span>
                <div className="health-bar"><i style={{ width: `${catalogReadiness}%` }} /></div>
                <strong>{catalogReadiness}%</strong>
              </div>
              <div>
                <span>Shelf availability</span>
                <div className="health-bar"><i style={{ width: `${shelfAvailability}%` }} /></div>
                <strong>{shelfAvailability}%</strong>
              </div>
              <div>
                <span>Hold exposure</span>
                <div className="health-bar warn"><i style={{ width: `${holdExposure}%` }} /></div>
                <strong>{holdExposure}%</strong>
              </div>
            </div>
          </div>

          <div className="storedesk-health-card">
            <h3>Operational risks</h3>
            <div className="storedesk-risk-list">
              {riskItems.map((risk) => (
                <article className={`storedesk-risk ${risk.severity}`} key={risk.key}>
                  <strong>{risk.title}</strong>
                  <p>{risk.detail}</p>
                  <button className="secondary-button" onClick={risk.onClick} type="button">{risk.actionLabel}</button>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="storedesk-pulse">
          <h3>7-day revenue pulse</h3>
          <div className="storedesk-revenue-bars">
            {revenueTrend.map((entry) => (
              <div className="storedesk-revenue-day" key={entry.dayKey}>
                <div className="bar-track">
                  <i style={{ height: `${Math.max(8, Math.round((entry.total / peakDayRevenue) * 100))}%` }} />
                </div>
                <div>
                  <strong>{entry.label}</strong>
                  <span>{money(entry.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inventory-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Management watchlist</p>
            <h2>Inventory health</h2>
          </div>
          <button className="secondary-button" onClick={() => onOpenInventory("catalog")} type="button">
            <Search size={16} />
            Catalog queue
          </button>
        </div>

        <div className="storedesk-summary-chips storedesk-health-chips">
          <span>In stock units: {inStockUnits}</span>
          <span>Hold units: {holdUnits}</span>
          <span>Needs catalog: {needsCatalogUnits}</span>
          <span>Total units: {totalUnits}</span>
        </div>

        <div className="storedesk-watch-grid">
          <article className="storedesk-watch-card">
            <h3>Highest value SKUs</h3>
            <div className="storedesk-list">
              {highestValueSku.map((item) => (
                <div className="storedesk-list-row" key={item.sku}>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.sku} · Qty {item.qty ?? 1}</span>
                  </div>
                  <strong>{money(item.price * (item.qty ?? 1))}</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="storedesk-watch-card">
            <h3>At-risk SKUs</h3>
            {atRiskSku.length === 0 && <p className="storedesk-empty">No at-risk SKUs right now.</p>}
            <div className="storedesk-list">
              {atRiskSku.map((item) => (
                <div className="storedesk-list-row" key={item.sku}>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.sku} · Qty {item.qty ?? 1}</span>
                  </div>
                  <span className={`status ${item.status.toLowerCase().replaceAll(" ", "-")}`}>{item.status}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

function InventoryView({
  inventoryDefaults,
  inventoryIntent,
  inventoryItems,
  onAddToInventory,
  onInventoryIntentHandled,
  onInventoryPrefillHandled,
  onRemoveItem,
  onUpdateItem,
  prefillQuery,
}) {
  const [invSearch, setInvSearch] = useState("");
  const [invStatus, setInvStatus] = useState("All");
  const [invSort, setInvSort] = useState("default");
  const [showCatalog, setShowCatalog] = useState(false);
  const [catSearch, setCatSearch] = useState("");
  const [catCategory, setCatCategory] = useState("All");
  const [editingSku, setEditingSku] = useState(null);
  const [editDraft, setEditDraft] = useState({});
  const [removeSku, setRemoveSku] = useState(null);
  const [expandedSku, setExpandedSku] = useState(null);
  const [showIntake, setShowIntake] = useState(false);
  const [intakeDraft, setIntakeDraft] = useState(() => createInventoryDefaultsDraft(inventoryDefaults));
  const [addingFromCatalogId, setAddingFromCatalogId] = useState(null);
  const [addDraft, setAddDraft] = useState({});

  const categories = ["All", "Comics", "Cards", "Games", "Movies"];

  const filteredInventory = useMemo(() => {
    let items = inventoryItems.filter((item) => {
      const matchesStatus = invStatus === "All" || item.status === invStatus;
      const text = `${item.sku} ${item.title} ${item.condition} ${item.location} ${item.source} ${item.notes || ""}`.toLowerCase();
      return matchesStatus && text.includes(invSearch.toLowerCase());
    });
    if (invSort === "price-high") items = [...items].sort((a, b) => b.price - a.price);
    else if (invSort === "price-low") items = [...items].sort((a, b) => a.price - b.price);
    else if (invSort === "az") items = [...items].sort((a, b) => a.title.localeCompare(b.title));
    return items;
  }, [inventoryItems, invSearch, invStatus, invSort]);

  const filteredCatalog = useMemo(() => {
    return catalogItems.filter((item) => {
      const matchesCategory = catCategory === "All" || item.category === catCategory;
      const text = `${item.title} ${item.category} ${item.edition} ${item.variant}`.toLowerCase();
      return matchesCategory && text.includes(catSearch.toLowerCase());
    });
  }, [catSearch, catCategory]);

  useEffect(() => {
    if (!prefillQuery) {
      return;
    }
    setInvSearch(prefillQuery);
    onInventoryPrefillHandled();
  }, [prefillQuery, onInventoryPrefillHandled]);

  useEffect(() => {
    if (!inventoryIntent) {
      return;
    }

    if (inventoryIntent === "catalog") {
      setShowCatalog(true);
      setShowIntake(false);
    }
    if (inventoryIntent === "intake") {
      setShowIntake(true);
      setShowCatalog(false);
    }
    if (inventoryIntent === "inventory") {
      setShowIntake(false);
    }

    onInventoryIntentHandled();
  }, [inventoryIntent, onInventoryIntentHandled]);

  function startEdit(item, event) {
    event.stopPropagation();
    setEditingSku(item.sku);
    setExpandedSku(null);
    setEditDraft({ qty: item.qty ?? 1, price: item.price, cost: item.cost, condition: item.condition, status: item.status, location: item.location, notes: item.notes || "" });
  }

  function saveEdit(sku) {
    onUpdateItem(sku, editDraft);
    setEditingSku(null);
  }

  function startAdd(catItem) {
    setAddingFromCatalogId(catItem.id);
    setAddDraft({ title: catItem.title, condition: catItem.grade, price: catItem.market, cost: "", location: "", qty: 1 });
  }

  function confirmAdd() {
    if (!addDraft.title || !addDraft.price) return;
    onAddToInventory(addDraft);
    setAddingFromCatalogId(null);
  }

  function submitIntake(event) {
    event.preventDefault();
    if (!intakeDraft.title || !intakeDraft.price) return;
    onAddToInventory(intakeDraft);
    setIntakeDraft(createInventoryDefaultsDraft(inventoryDefaults));
    setShowIntake(false);
  }

  useEffect(() => {
    setIntakeDraft((current) => ({
      ...current,
      condition: current.title || current.price || current.cost || current.notes ? current.condition : inventoryDefaults.condition,
      location: current.title || current.price || current.cost || current.notes ? current.location : inventoryDefaults.location,
    }));
  }, [inventoryDefaults.condition, inventoryDefaults.location]);

  function toggleExpand(sku) {
    if (editingSku) return;
    setExpandedSku((prev) => (prev === sku ? null : sku));
  }

  const statusBadgeClass = { "In stock": "badge-green", Hold: "badge-yellow", "Needs catalog": "badge-gray" };
  const totalUnits = inventoryItems.reduce((s, i) => s + (i.qty ?? 1), 0);
  const totalValue = inventoryItems.reduce((s, i) => s + i.price * (i.qty ?? 1), 0);
  const totalCost = inventoryItems.reduce((s, i) => s + i.cost * (i.qty ?? 1), 0);
  const margin = totalCost > 0 ? Math.round(((totalValue - totalCost) / totalCost) * 100) : null;

  return (
    <div className="inventory-view">
      <div className="inv-stats-row">
        <div className="inv-stat">
          <span>SKUs</span>
          <strong>{inventoryItems.length}</strong>
        </div>
        <div className="inv-stat">
          <span>Total units</span>
          <strong>{totalUnits}</strong>
        </div>
        <div className="inv-stat">
          <span>Total value</span>
          <strong>{money(totalValue)}</strong>
        </div>
        <div className="inv-stat">
          <span>Total cost</span>
          <strong>{money(totalCost)}</strong>
        </div>
        <div className="inv-stat">
          <span>Margin</span>
          <strong>{margin !== null ? `${margin}%` : "—"}</strong>
        </div>
      </div>

      <section className="inv-intake-panel">
        <div className="inv-intake-header">
          <div>
            <p className="eyebrow">Stock intake</p>
            <h3>Add inventory not bought from customers</h3>
          </div>
          <button className="secondary-button" onClick={() => setShowIntake((value) => !value)} type="button">
            <PackagePlus size={16} />
            {showIntake ? "Close intake" : "Add stock item"}
          </button>
        </div>

        {showIntake && (
          <form className="inv-intake-form" onSubmit={submitIntake}>
            <label>
              Item name
              <input
                value={intakeDraft.title}
                onChange={(e) => setIntakeDraft({ ...intakeDraft, title: e.target.value })}
                placeholder="Coca-Cola 24 pack or MTG Play Booster Box"
                required
              />
            </label>
            <label>
              Qty
              <input
                type="number"
                min="1"
                value={intakeDraft.qty}
                onChange={(e) => setIntakeDraft({ ...intakeDraft, qty: e.target.value })}
                required
              />
            </label>
            <label>
              Condition
              <input
                value={intakeDraft.condition}
                onChange={(e) => setIntakeDraft({ ...intakeDraft, condition: e.target.value })}
                placeholder="New, Sealed, NM"
              />
            </label>
            <label>
              Status
              <select value={intakeDraft.status} onChange={(e) => setIntakeDraft({ ...intakeDraft, status: e.target.value })}>
                <option>In stock</option>
                <option>Hold</option>
                <option>Needs catalog</option>
              </select>
            </label>
            <label>
              Sell price
              <input
                type="number"
                value={intakeDraft.price}
                onChange={(e) => setIntakeDraft({ ...intakeDraft, price: e.target.value })}
                required
              />
            </label>
            <label>
              Unit cost
              <input
                type="number"
                value={intakeDraft.cost}
                onChange={(e) => setIntakeDraft({ ...intakeDraft, cost: e.target.value })}
              />
            </label>
            <label>
              Location
              <input
                value={intakeDraft.location}
                onChange={(e) => setIntakeDraft({ ...intakeDraft, location: e.target.value })}
                placeholder="Back Stock"
              />
            </label>
            <label>
              Source
              <input
                value={intakeDraft.source}
                onChange={(e) => setIntakeDraft({ ...intakeDraft, source: e.target.value })}
                placeholder="Supplier order"
              />
            </label>
            <label className="inv-intake-notes">
              Notes
              <textarea
                value={intakeDraft.notes}
                onChange={(e) => setIntakeDraft({ ...intakeDraft, notes: e.target.value })}
                rows={2}
                placeholder="Case count, distributor invoice, shelf notes..."
              />
            </label>
            <div className="inv-intake-actions">
              <button type="button" className="secondary-button" onClick={() => setShowIntake(false)}>
                Cancel
              </button>
              <button type="submit" className="primary-button">
                Add to inventory
              </button>
            </div>
          </form>
        )}
      </section>

      <div className="inv-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input value={invSearch} onChange={(e) => setInvSearch(e.target.value)} placeholder="Search SKU, title, location, notes..." />
        </div>
        <div className="inv-filter-group">
          {["All", "In stock", "Hold", "Needs catalog"].map((s) => (
            <button key={s} className={invStatus === s ? "active" : ""} onClick={() => setInvStatus(s)}>
              {s}
            </button>
          ))}
        </div>
        <select className="inv-sort-select" value={invSort} onChange={(e) => setInvSort(e.target.value)}>
          <option value="default">Default order</option>
          <option value="az">A – Z</option>
          <option value="price-high">Price: High → Low</option>
          <option value="price-low">Price: Low → High</option>
        </select>
      </div>

      <div className="inv-table-wrap">
        {filteredInventory.length === 0 ? (
          <p className="inv-empty">No items match your filters.</p>
        ) : (
          <table className="inv-table">
            <thead>
              <tr>
                <th></th>
                <th>SKU</th>
                <th>Title</th>
                <th>Qty</th>
                <th>Condition</th>
                <th>Status</th>
                <th>Price</th>
                <th>Cost</th>
                <th>Location</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.map((item) => {
                const isEditing = editingSku === item.sku;
                const isExpanded = expandedSku === item.sku;
                const itemMargin = item.cost > 0 ? Math.round(((item.price - item.cost) / item.cost) * 100) : null;

                return (
                  <React.Fragment key={item.sku}>
                    <tr
                      className={`inv-row${isEditing ? " inv-editing-row" : ""}${isExpanded ? " inv-expanded-row" : ""}`}
                      onClick={() => !isEditing && toggleExpand(item.sku)}
                      style={{ cursor: isEditing ? "default" : "pointer" }}
                    >
                      <td className="inv-chevron-cell">
                        <ChevronRight size={15} className={`inv-row-chevron${isExpanded ? " open" : ""}`} />
                      </td>
                      <td className="inv-sku">{item.sku}</td>
                      <td className="inv-title-cell">
                        <span>{item.title}</span>
                        {item.notes && !isExpanded && <span className="inv-notes-preview">{item.notes}</span>}
                      </td>
                      <td>
                        {isEditing ? (
                          <input className="inv-cell-input inv-qty-input" type="number" min="1" value={editDraft.qty} onChange={(e) => setEditDraft({ ...editDraft, qty: e.target.value })} onClick={(e) => e.stopPropagation()} />
                        ) : (
                          <span className="inv-qty-badge">{item.qty ?? 1}</span>
                        )}
                      </td>
                      <td>
                        {isEditing ? (
                          <input className="inv-cell-input" value={editDraft.condition} onChange={(e) => setEditDraft({ ...editDraft, condition: e.target.value })} onClick={(e) => e.stopPropagation()} />
                        ) : (
                          item.condition
                        )}
                      </td>
                      <td>
                        {isEditing ? (
                          <select className="inv-cell-select" value={editDraft.status} onChange={(e) => setEditDraft({ ...editDraft, status: e.target.value })} onClick={(e) => e.stopPropagation()}>
                            <option>In stock</option>
                            <option>Hold</option>
                            <option>Needs catalog</option>
                          </select>
                        ) : (
                          <span className={`inv-badge ${statusBadgeClass[item.status] || "badge-gray"}`}>{item.status}</span>
                        )}
                      </td>
                      <td>
                        {isEditing ? (
                          <input className="inv-cell-input" type="number" value={editDraft.price} onChange={(e) => setEditDraft({ ...editDraft, price: e.target.value })} onClick={(e) => e.stopPropagation()} />
                        ) : (
                          money(item.price)
                        )}
                      </td>
                      <td>
                        {isEditing ? (
                          <input className="inv-cell-input" type="number" value={editDraft.cost} onChange={(e) => setEditDraft({ ...editDraft, cost: e.target.value })} onClick={(e) => e.stopPropagation()} />
                        ) : (
                          money(item.cost)
                        )}
                      </td>
                      <td>
                        {isEditing ? (
                          <input className="inv-cell-input" value={editDraft.location} onChange={(e) => setEditDraft({ ...editDraft, location: e.target.value })} onClick={(e) => e.stopPropagation()} />
                        ) : (
                          item.location
                        )}
                      </td>
                      <td className="inv-actions-cell" onClick={(e) => e.stopPropagation()}>
                        {isEditing ? (
                          <>
                            <button className="inv-icon-btn inv-confirm" title="Save" onClick={() => saveEdit(item.sku)}>
                              <Check size={15} />
                            </button>
                            <button className="inv-icon-btn inv-cancel" title="Cancel" onClick={() => setEditingSku(null)}>
                              <X size={15} />
                            </button>
                          </>
                        ) : removeSku === item.sku ? (
                          <>
                            <span className="inv-remove-confirm">Remove?</span>
                            <button className="inv-icon-btn inv-confirm" title="Confirm remove" onClick={() => { onRemoveItem(item.sku); setRemoveSku(null); }}>
                              <Check size={15} />
                            </button>
                            <button className="inv-icon-btn inv-cancel" title="Cancel" onClick={() => setRemoveSku(null)}>
                              <X size={15} />
                            </button>
                          </>
                        ) : (
                          <>
                            <button className="inv-icon-btn inv-edit" title="Edit" onClick={(e) => startEdit(item, e)}>
                              <Pencil size={15} />
                            </button>
                            <button className="inv-icon-btn inv-remove" title="Remove" onClick={(e) => { e.stopPropagation(); setRemoveSku(item.sku); }}>
                              <Trash2 size={15} />
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                    {isExpanded && !isEditing && (
                      <tr className="inv-detail-row">
                        <td colSpan={10}>
                          <div className="inv-detail-panel">
                            <div className="inv-detail-grid">
                              <div className="inv-detail-field">
                                <span>SKU</span>
                                <strong>{item.sku}</strong>
                              </div>
                              <div className="inv-detail-field">
                                <span>Quantity</span>
                                <strong>{item.qty ?? 1}</strong>
                              </div>
                              <div className="inv-detail-field">
                                <span>Condition</span>
                                <strong>{item.condition || "—"}</strong>
                              </div>
                              <div className="inv-detail-field">
                                <span>Status</span>
                                <span className={`inv-badge ${statusBadgeClass[item.status] || "badge-gray"}`}>{item.status}</span>
                              </div>
                              <div className="inv-detail-field">
                                <span>Sell price</span>
                                <strong>{money(item.price)}</strong>
                              </div>
                              <div className="inv-detail-field">
                                <span>Cost paid</span>
                                <strong>{money(item.cost)}</strong>
                              </div>
                              <div className="inv-detail-field">
                                <span>Margin per unit</span>
                                <strong className={itemMargin !== null && itemMargin >= 0 ? "inv-margin-pos" : "inv-margin-neg"}>
                                  {itemMargin !== null ? `${itemMargin}%` : "—"}&nbsp;({money(item.price - item.cost)})
                                </strong>
                              </div>
                              <div className="inv-detail-field">
                                <span>Total value (qty)</span>
                                <strong>{money(item.price * (item.qty ?? 1))}</strong>
                              </div>
                              <div className="inv-detail-field">
                                <span>Location</span>
                                <strong>{item.location || "—"}</strong>
                              </div>
                              <div className="inv-detail-field">
                                <span>Source</span>
                                <strong>{item.source || "—"}</strong>
                              </div>
                            </div>
                            <div className="inv-detail-notes">
                              <span>Notes</span>
                              <textarea
                                className="inv-notes-textarea"
                                value={item.notes || ""}
                                placeholder="Add notes about condition, provenance, buyer interest…"
                                onChange={(e) => onUpdateItem(item.sku, { notes: e.target.value })}
                                rows={2}
                              />
                            </div>
                            <div className="inv-detail-actions">
                              <button className="inv-detail-edit-btn" onClick={(e) => startEdit(item, e)}>
                                <Pencil size={14} />
                                Edit item
                              </button>
                              <button className="inv-detail-remove-btn" onClick={(e) => { e.stopPropagation(); setRemoveSku(item.sku); setExpandedSku(null); }}>
                                <Trash2 size={14} />
                                Remove
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <div className="catalog-ref-panel">
        <button className="catalog-ref-toggle" onClick={() => setShowCatalog((v) => !v)}>
          <BookOpen size={16} />
          Market Catalog Reference
          <ChevronDown size={16} className={showCatalog ? "chevron-open" : ""} />
        </button>
        {showCatalog && (
          <>
            <div className="catalog-tools">
              <div className="search-box">
                <Search size={18} />
                <input value={catSearch} onChange={(e) => setCatSearch(e.target.value)} placeholder="Search title, edition, variant..." />
              </div>
              <div className="category-tabs">
                {categories.map((entry) => (
                  <button className={catCategory === entry ? "active" : ""} key={entry} onClick={() => setCatCategory(entry)}>
                    {entry === "All" && <Grid2X2 size={16} />}
                    {entry === "Comics" && <BookOpen size={16} />}
                    {entry === "Cards" && <WalletCards size={16} />}
                    {entry === "Games" && <Library size={16} />}
                    {entry === "Movies" && <ClipboardList size={16} />}
                    {entry}
                  </button>
                ))}
              </div>
            </div>
            <div className="catalog-grid">
              {filteredCatalog.map((item) => {
                const inStock = inventoryItems.some((inv) => normalizeName(inv.title) === normalizeName(item.title));
                const isAdding = addingFromCatalogId === item.id;
                return (
                  <article className="catalog-card" key={item.id}>
                    <div className="catalog-img-wrap">
                      <img src={item.image} alt="" />
                      {inStock && <span className="catalog-in-stock-badge">In stock</span>}
                    </div>
                    <div className="catalog-card-body">
                      <div className="card-title-line">
                        <strong>{item.title}</strong>
                        <span>{money(item.market)}</span>
                      </div>
                      <p>{item.edition}</p>
                      <div className="chip-row">
                        <span>{item.category}</span>
                        <span>{item.variant}</span>
                        <span>{item.grade}</span>
                        <span className="demand-chip">Demand: {item.demand}</span>
                      </div>
                      {isAdding ? (
                        <div className="cat-add-form">
                          <input className="cat-add-input" placeholder="Condition" value={addDraft.condition} onChange={(e) => setAddDraft({ ...addDraft, condition: e.target.value })} />
                          <input className="cat-add-input" type="number" placeholder="Sell price" value={addDraft.price} onChange={(e) => setAddDraft({ ...addDraft, price: e.target.value })} />
                          <input className="cat-add-input" type="number" placeholder="Cost paid" value={addDraft.cost} onChange={(e) => setAddDraft({ ...addDraft, cost: e.target.value })} />
                          <input className="cat-add-input" placeholder="Location" value={addDraft.location} onChange={(e) => setAddDraft({ ...addDraft, location: e.target.value })} />
                          <input className="cat-add-input" type="number" min="1" placeholder="Qty" value={addDraft.qty ?? 1} onChange={(e) => setAddDraft({ ...addDraft, qty: e.target.value })} />
                          <div className="cat-add-actions">
                            <button className="cat-add-confirm" onClick={confirmAdd}>Add to inventory</button>
                            <button className="cat-add-cancel" onClick={() => setAddingFromCatalogId(null)}>Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <button className="cat-add-trigger" onClick={() => startAdd(item)}>
                          <Plus size={14} />
                          Add to inventory
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function CollectorView({
  inventoryItems,
  onOpenCatalog,
  onOpenInventoryForItem,
  onStartTransaction,
  requests,
  storeProfile,
}) {
  const [activeTab, setActiveTab] = useState("buy-from-store");
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [urgencyFilter, setUrgencyFilter] = useState("All");
  const [sortBy, setSortBy] = useState("match");
  const [watchlist, setWatchlist] = useState([]);
  const [snoozed, setSnoozed] = useState([]);

  const categoryOptions = useMemo(() => {
    const values = new Set(requests.map((request) => request.category || "Other"));
    return ["All", ...Array.from(values).sort((left, right) => left.localeCompare(right))];
  }, [requests]);

  const urgencyOrder = { High: 3, Medium: 2, Low: 1 };

  const requestsWithMatch = useMemo(() => {
    return requests.map((request) => {
      const requestName = normalizeName(request.itemName);
      const rankedMatches = inventoryItems
        .map((item) => {
          const itemName = normalizeName(item.title);
          let score = 0;

          if (itemName === requestName) {
            score += 65;
          } else if (itemName.includes(requestName) || requestName.includes(itemName)) {
            score += 40;
          }

          if (request.category && request.category === inferCategoryFromName(item.title)) {
            score += 20;
          }

          const targetPrice = Number(request.targetPrice) || 0;
          if (targetPrice > 0) {
            const priceDistance = Math.abs(item.price - targetPrice) / targetPrice;
            score += Math.max(0, 15 - Math.round(priceDistance * 15));
          }

          if (item.status === "In stock") {
            score += 10;
          } else if (item.status === "Hold") {
            score += 4;
          }

          if ((item.qty ?? 1) > 0) {
            score += 5;
          }

          return { item, score };
        })
        .filter((entry) => entry.score > 0)
        .sort((left, right) => right.score - left.score);

      const bestMatch = rankedMatches[0] || null;
      const confidence = !bestMatch ? "none" : bestMatch.score >= 80 ? "high" : bestMatch.score >= 55 ? "medium" : "low";
      const fulfillable = Boolean(bestMatch && bestMatch.item.status === "In stock" && (bestMatch.item.qty ?? 1) > 0);

      return {
        ...request,
        bestMatch,
        confidence,
        fulfillable,
        opportunityValue: request.requestType === "buy-from-store"
          ? Math.max(0, Math.min(Number(request.targetPrice) || 0, bestMatch?.item.price || Number(request.targetPrice) || 0))
          : Math.max(0, Number(request.targetPrice) || 0),
      };
    });
  }, [inventoryItems, requests]);

  const nearbyRequests = useMemo(
    () => requestsWithMatch.filter((request) => request.locationBucket === storeProfile.locationBucket),
    [requestsWithMatch, storeProfile.locationBucket]
  );

  const filteredRequests = useMemo(() => {
    let items = nearbyRequests.filter((request) => {
      const isTabMatch = request.requestType === activeTab;
      const isSnoozed = snoozed.includes(request.requestId);
      const queryText = `${request.clientName} ${request.itemName} ${request.category} ${request.notes || ""}`.toLowerCase();
      const matchesQuery = !query || queryText.includes(query.toLowerCase());
      const matchesCategory = categoryFilter === "All" || request.category === categoryFilter;
      const matchesUrgency = urgencyFilter === "All" || request.urgency === urgencyFilter;
      return isTabMatch && !isSnoozed && matchesQuery && matchesCategory && matchesUrgency;
    });

    if (sortBy === "match") {
      items = [...items].sort((left, right) => (right.bestMatch?.score || 0) - (left.bestMatch?.score || 0));
    }
    if (sortBy === "newest") {
      items = [...items].sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
    }
    if (sortBy === "value-high") {
      items = [...items].sort((left, right) => right.opportunityValue - left.opportunityValue);
    }
    if (sortBy === "urgency") {
      items = [...items].sort((left, right) => (urgencyOrder[right.urgency] || 0) - (urgencyOrder[left.urgency] || 0));
    }

    return items;
  }, [activeTab, categoryFilter, nearbyRequests, query, snoozed, sortBy, urgencyFilter]);

  const buyNearby = nearbyRequests.filter((request) => request.requestType === "buy-from-store");
  const sellNearby = nearbyRequests.filter((request) => request.requestType === "sell-to-store");
  const fulfillableCount = buyNearby.filter((request) => request.fulfillable).length;
  const atRiskCount = nearbyRequests.filter((request) => request.confidence === "none" || (request.requestType === "buy-from-store" && !request.fulfillable)).length;
  const opportunityValue = nearbyRequests.reduce((sum, request) => sum + request.opportunityValue, 0);

  function toggleWatch(requestId) {
    setWatchlist((current) =>
      current.includes(requestId) ? current.filter((id) => id !== requestId) : [...current, requestId]
    );
  }

  function snoozeRequest(requestId) {
    setSnoozed((current) => (current.includes(requestId) ? current : [...current, requestId]));
  }

  return (
    <div className="collector-view collector-network-view">
      <section className="collector-hero collector-network-hero">
        <div>
          <p className="eyebrow">Collector network</p>
          <h2>Nearby demand matched to your inventory and intake opportunities.</h2>
          <p>
            Store bucket: <strong>{storeProfile.locationBucket}</strong>. Live feed combines direct network requests and derived customer intent.
          </p>
        </div>
        <div className="market-signal">
          <Sparkles size={22} />
          <strong>{nearbyRequests.length} nearby requests</strong>
          <span>{buyNearby.length} buy leads · {sellNearby.length} sell leads</span>
        </div>
      </section>

      <section className="metric-band collector-kpis">
        <Metric icon={MapPin} label="Nearby active" value={nearbyRequests.length} note={`${storeProfile.locationBucket} bucket`} />
        <Metric icon={BadgeCheck} label="Instantly fulfillable" value={fulfillableCount} note="Buy requests with in-stock matches" />
        <Metric icon={Gauge} label="At risk" value={atRiskCount} note="Needs action or better match" />
        <Metric icon={CircleDollarSign} label="Opportunity" value={money(opportunityValue)} note="Target value across nearby feed" />
      </section>

      <section className="collector-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Request matchboard</p>
            <h2>Buy and sell intent feed</h2>
          </div>
          <button className="secondary-button" onClick={onOpenCatalog} type="button">
            <BookOpen size={16} />
            Open catalog
          </button>
        </div>

        <div className="collector-tabs" role="tablist" aria-label="Collector request tabs">
          <button className={activeTab === "buy-from-store" ? "active" : ""} onClick={() => setActiveTab("buy-from-store")} role="tab" type="button">
            Buy requests ({buyNearby.length})
          </button>
          <button className={activeTab === "sell-to-store" ? "active" : ""} onClick={() => setActiveTab("sell-to-store")} role="tab" type="button">
            Sell requests ({sellNearby.length})
          </button>
        </div>

        <div className="collector-controls">
          <div className="search-box">
            <Search size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search client, item, or notes" />
          </div>
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
            {categoryOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <select value={urgencyFilter} onChange={(event) => setUrgencyFilter(event.target.value)}>
            <option value="All">All urgency</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="match">Sort: Match strength</option>
            <option value="newest">Sort: Newest</option>
            <option value="value-high">Sort: Opportunity high-low</option>
            <option value="urgency">Sort: Urgency</option>
          </select>
        </div>

        <div className="collector-request-grid">
          {filteredRequests.length === 0 && (
            <p className="collector-empty">No requests match your current filters in this nearby bucket.</p>
          )}

          {filteredRequests.map((request) => (
            <article className="collector-request-card" key={request.requestId}>
              <div className="collector-request-top">
                <div className="collector-request-id">
                  <strong>{request.clientName}</strong>
                  <span>{request.locationBucket} · {request.sourceLabel}</span>
                </div>
                <span className={`collector-urgency ${request.urgency.toLowerCase()}`}>{request.urgency}</span>
              </div>

              <div className="collector-request-item">
                <strong>{request.itemName}</strong>
                <span>{request.category} · Prefers {request.conditionPreference} · Target {money(request.targetPrice)}</span>
              </div>

              <div className="collector-match-line">
                {request.bestMatch ? (
                  <>
                    <span>
                      Match {request.bestMatch.score}%: {request.bestMatch.item.title} ({request.bestMatch.item.sku})
                    </span>
                    <span className={`status ${request.bestMatch.item.status.toLowerCase().replaceAll(" ", "-")}`}>
                      {request.bestMatch.item.status} · Qty {request.bestMatch.item.qty ?? 1}
                    </span>
                  </>
                ) : (
                  <span>No inventory match yet. Route to catalog/inventory review.</span>
                )}
              </div>

              <p>{request.notes}</p>

              <div className="collector-request-actions">
                {request.requestType === "buy-from-store" ? (
                  <>
                    <button className="secondary-button" onClick={() => onOpenInventoryForItem(request.itemName)} type="button">
                      <Boxes size={15} />
                      Open inventory
                    </button>
                    <button className="primary-button" onClick={() => onStartTransaction(request)} type="button">
                      <ReceiptText size={15} />
                      Start transaction
                    </button>
                  </>
                ) : (
                  <>
                    <button className="secondary-button" onClick={() => onStartTransaction(request)} type="button">
                      <ShoppingBag size={15} />
                      Start intake
                    </button>
                    <button className="secondary-button" onClick={() => onOpenInventoryForItem(request.itemName)} type="button">
                      <Boxes size={15} />
                      Check matching stock
                    </button>
                  </>
                )}
                <button className="secondary-button" onClick={() => toggleWatch(request.requestId)} type="button">
                  {watchlist.includes(request.requestId) ? "Unwatch" : "Watch"}
                </button>
                <button className="secondary-button" onClick={() => snoozeRequest(request.requestId)} type="button">
                  Snooze
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Metric({ icon: Icon, label, value, note }) {
  return (
    <article className="metric-card">
      <Icon size={22} />
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{note}</p>
    </article>
  );
}

function Action({ icon: Icon, onClick, title, copy }) {
  return (
    <button className="action-card" onClick={onClick} type="button">
      <Icon size={20} />
      <span>
        <strong>{title}</strong>
        <small>{copy}</small>
      </span>
    </button>
  );
}

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Keep fallback simple for demo stability.
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="app-shell">
          <section className="workspace">
            <header className="topbar">
              <div>
                <p className="eyebrow">System state</p>
                <h1>Something went wrong</h1>
              </div>
            </header>
            <section className="transaction-panel">
              <p>The app hit an unexpected error. Refresh to continue the demo.</p>
            </section>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
