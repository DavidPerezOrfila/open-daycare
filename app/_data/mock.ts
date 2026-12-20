import type {
  ChildProfile,
  ChildProfilePageData,
  ChildSummary,
  ClassroomSummary,
  FeedPost,
  HomeFeedPageData,
  KidsPageData,
  NavItem,
  NavItemId,
  ParentLink,
  ParentLinkStatus,
  TeacherProfile,
} from "./types";

const MOCK_TEACHER: TeacherProfile = {
  id: "caro-gimenez",
  firstName: "Caro",
  fullName: "Caro Giménez",
  initial: "C",
  roleLabel: "Maestra · Soles",
  avatarBg: "#F2937A",
  avatarText: "#FFFFFF",
};

const MOCK_CLASSROOM: ClassroomSummary = {
  id: "sala-soles",
  badgeLabel: "Guardería",
  name: "Sala Soles",
  childrenCount: 12,
  dateLabel: "martes 17 jun",
};

const MOCK_NAV_ITEMS: readonly NavItem[] = [
  { id: "feed", label: "Feed", href: "/", icon: "home", active: true },
  { id: "ninos", label: "Niños", href: "/kids", icon: "users" },
  { id: "avisos", label: "Avisos", href: "#", icon: "bell" },
  { id: "mi-cuenta", label: "Mi cuenta", href: "#", icon: "user" },
];

function formatParentStatus(status: ParentLinkStatus): string {
  return status === "activa" ? "ACTIVA" : "PENDIENTE";
}

function createParentLink(
  name: string,
  initial: string,
  relationLabel: string,
  status: ParentLinkStatus,
  avatarBg: string,
  avatarText = "#FFFFFF",
): ParentLink {
  const kebabName = name
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, "-");

  return {
    id: `parent-${kebabName}`,
    name,
    initial,
    relationLabel,
    status,
    statusLabel: formatParentStatus(status),
    avatarBg,
    avatarText,
  };
}

const MOCK_CHILDREN: readonly ChildProfile[] = [
  {
    id: "child-mateo-fernandez",
    slug: "mateo-fernandez",
    fullName: "Mateo Fernández",
    initial: "M",
    ageLabel: "3 años",
    parentsLabel: "2 padres vinculados",
    avatarBg: "#A9D9E8",
    avatarText: "#1F7A93",
    badge: { label: "MANÍ", tone: "diet" },
    classroomLabel: "Soles",
    birthDateLabel: "12 mar 2022",
    joinedAtLabel: "feb 2025",
    allergiesNotes:
      "Alergia al maní. Evitar frutos secos. Lleva inhalador en la mochila.",
    parents: [
      createParentLink(
        "Lucía Fernández",
        "L",
        "Mamá · activa",
        "activa",
        "#C9B6E8",
      ),
      createParentLink(
        "Diego Fernández",
        "D",
        "Papá · invitación enviada",
        "pendiente",
        "#A9C7E8",
      ),
    ],
  },
  {
    id: "child-sofia-mendez",
    slug: "sofia-mendez",
    fullName: "Sofía Méndez",
    initial: "S",
    ageLabel: "2 años",
    parentsLabel: "1 padre vinculado",
    avatarBg: "#F4B8CC",
    avatarText: "#C44A7A",
    badge: null,
    classroomLabel: "Soles",
    birthDateLabel: "5 ago 2023",
    joinedAtLabel: "mar 2025",
    allergiesNotes: null,
    parents: [
      createParentLink(
        "Camila Méndez",
        "C",
        "Mamá · activa",
        "activa",
        "#C9B6E8",
      ),
    ],
  },
  {
    id: "child-benjamin-ruiz",
    slug: "benjamin-ruiz",
    fullName: "Benjamín Ruiz",
    initial: "B",
    ageLabel: "3 años",
    parentsLabel: "2 padres vinculados",
    avatarBg: "#B9DEC4",
    avatarText: "#3E8B62",
    badge: null,
    classroomLabel: "Soles",
    birthDateLabel: "20 ene 2022",
    joinedAtLabel: "feb 2025",
    allergiesNotes: "Usa pañales. Avisar a la familia si tiene fiebre.",
    parents: [
      createParentLink(
        "Martín Ruiz",
        "M",
        "Papá · activo",
        "activa",
        "#A9C7E8",
      ),
      createParentLink(
        "Paula Ruiz",
        "P",
        "Mamá · activa",
        "activa",
        "#C9B6E8",
      ),
    ],
  },
  {
    id: "child-valentina-soto",
    slug: "valentina-soto",
    fullName: "Valentina Soto",
    initial: "V",
    ageLabel: "2 años",
    parentsLabel: "sin padres vinculados",
    avatarBg: "#F4DC8E",
    avatarText: "#9A7B1E",
    badge: { label: "VINCULAR", tone: "pending-link" },
    classroomLabel: "Soles",
    birthDateLabel: "3 nov 2023",
    joinedAtLabel: "mar 2025",
    allergiesNotes: null,
    parents: [],
  },
  {
    id: "child-tomas-diaz",
    slug: "tomas-diaz",
    fullName: "Tomás Díaz",
    initial: "T",
    ageLabel: "3 años",
    parentsLabel: "1 padre vinculado",
    avatarBg: "#C9B6E8",
    avatarText: "#7B5FC0",
    badge: { label: "LACTOSA", tone: "diet" },
    classroomLabel: "Soles",
    birthDateLabel: "17 jun 2022",
    joinedAtLabel: "feb 2025",
    allergiesNotes: "Intolerancia a la lactosa. Solo leche sin lactosa.",
    parents: [
      createParentLink(
        "Andrés Díaz",
        "A",
        "Papá · activo",
        "activa",
        "#A9C7E8",
      ),
    ],
  },
  {
    id: "child-emma-castro",
    slug: "emma-castro",
    fullName: "Emma Castro",
    initial: "E",
    ageLabel: "2 años",
    parentsLabel: "1 padre vinculado",
    avatarBg: "#F4B8CC",
    avatarText: "#C44A7A",
    badge: null,
    classroomLabel: "Soles",
    birthDateLabel: "9 sep 2023",
    joinedAtLabel: "mar 2025",
    allergiesNotes: null,
    parents: [
      createParentLink(
        "Florencia Castro",
        "F",
        "Mamá · activa",
        "activa",
        "#C9B6E8",
      ),
    ],
  },
  {
    id: "child-lucas-romero",
    slug: "lucas-romero",
    fullName: "Lucas Romero",
    initial: "L",
    ageLabel: "3 años",
    parentsLabel: "1 padre vinculado",
    avatarBg: "#A9D9E8",
    avatarText: "#1F7A93",
    badge: null,
    classroomLabel: "Soles",
    birthDateLabel: "2 abr 2022",
    joinedAtLabel: "feb 2025",
    allergiesNotes: null,
    parents: [
      createParentLink(
        "Nicolás Romero",
        "N",
        "Papá · activo",
        "activa",
        "#A9C7E8",
      ),
    ],
  },
  {
    id: "child-olivia-vega",
    slug: "olivia-vega",
    fullName: "Olivia Vega",
    initial: "O",
    ageLabel: "2 años",
    parentsLabel: "1 padre vinculado",
    avatarBg: "#B9DEC4",
    avatarText: "#3E8B62",
    badge: null,
    classroomLabel: "Soles",
    birthDateLabel: "28 jul 2023",
    joinedAtLabel: "mar 2025",
    allergiesNotes:
      "Duerme 30 minutos de siesta. Evitar jugo con azúcar.",
    parents: [
      createParentLink(
        "Valeria Vega",
        "V",
        "Mamá · activa",
        "activa",
        "#C9B6E8",
      ),
    ],
  },
];

const MOCK_FEED_POSTS: readonly FeedPost[] = [
  {
    id: "post-logro",
    authorName: "Mateo",
    authorInitial: "M",
    avatarBg: "#A9D9E8",
    avatarText: "#1F7A93",
    timeLabel: "14:20",
    publishedByLabel: "publicado por vos",
    category: "logro",
    recipientLabel: "Para: familia de Mateo",
    content:
      "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
    likesCount: 3,
    commentsCount: 1,
  },
  {
    id: "post-actividad",
    authorName: "Mateo",
    authorInitial: "M",
    avatarBg: "#A9D9E8",
    avatarText: "#1F7A93",
    timeLabel: "09:40",
    publishedByLabel: "publicado por vos",
    category: "actividad",
    recipientLabel: "Para: familia de Mateo",
    content:
      "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
    photoCaption: "pintando con témperas",
    likesCount: 5,
    commentsCount: 2,
  },
  {
    id: "post-anuncio",
    authorName: "Anuncio general",
    authorIcon: "megaphone",
    avatarBg: "#CCD8F4",
    avatarText: "#4E72C8",
    timeLabel: "07:50",
    publishedByLabel: "publicado por vos",
    category: "anuncio",
    recipientLabel: "Para: toda la sala",
    content:
      "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
    likesCount: 8,
    commentsCount: 0,
  },
];

export function getCurrentTeacher(): TeacherProfile {
  return { ...MOCK_TEACHER };
}

export function getClassroomSummary(): ClassroomSummary {
  return { ...MOCK_CLASSROOM };
}

export function getNavigationItems(
  activeId: NavItemId = "feed",
): readonly NavItem[] {
  return MOCK_NAV_ITEMS.map((item) => ({ ...item, active: item.id === activeId }));
}

export function getFeedPosts(): readonly FeedPost[] {
  return MOCK_FEED_POSTS.map((post) => ({ ...post }));
}

export function getHomeFeedPageData(): HomeFeedPageData {
  return {
    teacher: getCurrentTeacher(),
    classroom: getClassroomSummary(),
    navItems: getNavigationItems("feed"),
    posts: getFeedPosts(),
  };
}

function copyChildSummary(child: ChildSummary): ChildSummary {
  return {
    id: child.id,
    slug: child.slug,
    fullName: child.fullName,
    initial: child.initial,
    ageLabel: child.ageLabel,
    parentsLabel: child.parentsLabel,
    avatarBg: child.avatarBg,
    avatarText: child.avatarText,
    badge: child.badge ? { ...child.badge } : null,
  };
}

function copyChildProfile(child: ChildProfile): ChildProfile {
  return {
    ...copyChildSummary(child),
    classroomLabel: child.classroomLabel,
    birthDateLabel: child.birthDateLabel,
    joinedAtLabel: child.joinedAtLabel,
    allergiesNotes: child.allergiesNotes,
    parents: child.parents.map((parent) => ({ ...parent })),
  };
}

export function getChildSlugs(): readonly string[] {
  return MOCK_CHILDREN.map((child) => child.slug);
}

export function getChildSummaries(): readonly ChildSummary[] {
  return MOCK_CHILDREN.map(copyChildSummary);
}

export function getChildBySlug(slug: string): ChildProfile | null {
  const child = MOCK_CHILDREN.find((item) => item.slug === slug);
  return child ? copyChildProfile(child) : null;
}

export function getKidsPageData(): KidsPageData {
  return {
    teacher: getCurrentTeacher(),
    classroom: getClassroomSummary(),
    navItems: getNavigationItems("ninos"),
    children: getChildSummaries(),
  };
}

export function getChildProfilePageData(
  slug: string,
): ChildProfilePageData | null {
  const child = getChildBySlug(slug);
  if (!child) return null;

  return {
    teacher: getCurrentTeacher(),
    classroom: getClassroomSummary(),
    navItems: getNavigationItems("ninos"),
    child,
  };
}

export { formatParentStatus };
