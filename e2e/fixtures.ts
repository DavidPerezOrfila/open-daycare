export interface ParentFixture {
  readonly name: string;
  readonly relationLabel: string;
  readonly statusLabel: "ACTIVA" | "PENDIENTE";
}

export interface ChildFixture {
  readonly fullName: string;
  readonly slug: string;
  readonly ageLabel: string;
  readonly parentsLabel: string;
  readonly badge: string | null;
  readonly birthDateLabel: string;
  readonly joinedAtLabel: string;
  readonly allergiesNotes: string | null;
  readonly parents: readonly ParentFixture[];
}

export const CHILDREN: readonly ChildFixture[] = [
  {
    fullName: "Mateo Fernández",
    slug: "mateo-fernandez",
    ageLabel: "3 años",
    parentsLabel: "2 padres vinculados",
    badge: "MANÍ",
    birthDateLabel: "12 mar 2022",
    joinedAtLabel: "feb 2025",
    allergiesNotes:
      "Alergia al maní. Evitar frutos secos. Lleva inhalador en la mochila.",
    parents: [
      {
        name: "Lucía Fernández",
        relationLabel: "Mamá · activa",
        statusLabel: "ACTIVA",
      },
      {
        name: "Diego Fernández",
        relationLabel: "Papá · invitación enviada",
        statusLabel: "PENDIENTE",
      },
    ],
  },
  {
    fullName: "Sofía Méndez",
    slug: "sofia-mendez",
    ageLabel: "2 años",
    parentsLabel: "1 padre vinculado",
    badge: null,
    birthDateLabel: "5 ago 2023",
    joinedAtLabel: "mar 2025",
    allergiesNotes: null,
    parents: [
      {
        name: "Camila Méndez",
        relationLabel: "Mamá · activa",
        statusLabel: "ACTIVA",
      },
    ],
  },
  {
    fullName: "Benjamín Ruiz",
    slug: "benjamin-ruiz",
    ageLabel: "3 años",
    parentsLabel: "2 padres vinculados",
    badge: null,
    birthDateLabel: "20 ene 2022",
    joinedAtLabel: "feb 2025",
    allergiesNotes: "Usa pañales. Avisar a la familia si tiene fiebre.",
    parents: [
      {
        name: "Martín Ruiz",
        relationLabel: "Papá · activo",
        statusLabel: "ACTIVA",
      },
      {
        name: "Paula Ruiz",
        relationLabel: "Mamá · activa",
        statusLabel: "ACTIVA",
      },
    ],
  },
  {
    fullName: "Valentina Soto",
    slug: "valentina-soto",
    ageLabel: "2 años",
    parentsLabel: "sin padres vinculados",
    badge: "VINCULAR",
    birthDateLabel: "3 nov 2023",
    joinedAtLabel: "mar 2025",
    allergiesNotes: null,
    parents: [],
  },
  {
    fullName: "Tomás Díaz",
    slug: "tomas-diaz",
    ageLabel: "3 años",
    parentsLabel: "1 padre vinculado",
    badge: "LACTOSA",
    birthDateLabel: "17 jun 2022",
    joinedAtLabel: "feb 2025",
    allergiesNotes: "Intolerancia a la lactosa. Solo leche sin lactosa.",
    parents: [
      {
        name: "Andrés Díaz",
        relationLabel: "Papá · activo",
        statusLabel: "ACTIVA",
      },
    ],
  },
  {
    fullName: "Emma Castro",
    slug: "emma-castro",
    ageLabel: "2 años",
    parentsLabel: "1 padre vinculado",
    badge: null,
    birthDateLabel: "9 sep 2023",
    joinedAtLabel: "mar 2025",
    allergiesNotes: null,
    parents: [
      {
        name: "Florencia Castro",
        relationLabel: "Mamá · activa",
        statusLabel: "ACTIVA",
      },
    ],
  },
  {
    fullName: "Lucas Romero",
    slug: "lucas-romero",
    ageLabel: "3 años",
    parentsLabel: "1 padre vinculado",
    badge: null,
    birthDateLabel: "2 abr 2022",
    joinedAtLabel: "feb 2025",
    allergiesNotes: null,
    parents: [
      {
        name: "Nicolás Romero",
        relationLabel: "Papá · activo",
        statusLabel: "ACTIVA",
      },
    ],
  },
  {
    fullName: "Olivia Vega",
    slug: "olivia-vega",
    ageLabel: "2 años",
    parentsLabel: "1 padre vinculado",
    badge: null,
    birthDateLabel: "28 jul 2023",
    joinedAtLabel: "mar 2025",
    allergiesNotes: "Duerme 30 minutos de siesta. Evitar jugo con azúcar.",
    parents: [
      {
        name: "Valeria Vega",
        relationLabel: "Mamá · activa",
        statusLabel: "ACTIVA",
      },
    ],
  },
];
