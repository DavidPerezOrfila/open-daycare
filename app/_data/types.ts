export type PostCategory = "logro" | "actividad" | "anuncio";

export type NavIconName = "home" | "users" | "bell" | "user";

export type NavItemId = "feed" | "ninos" | "avisos" | "mi-cuenta";

export type ChildBadgeTone = "diet" | "pending-link";

export interface ChildBadge {
  readonly label: string; // "MANÍ" | "LACTOSA" | "VINCULAR"
  readonly tone: ChildBadgeTone;
}

export type ParentLinkStatus = "activa" | "pendiente";

export interface ParentLink {
  readonly id: string;
  readonly name: string;
  readonly initial: string;
  readonly relationLabel: string; // "Mamá · activa" | "Papá · activo" | "Papá · invitación enviada"
  readonly status: ParentLinkStatus;
  readonly statusLabel: string; // "ACTIVA" | "PENDIENTE"
  readonly avatarBg: string;
  readonly avatarText: string;
}

export interface ChildSummary {
  readonly id: string;
  readonly slug: string;
  readonly fullName: string;
  readonly initial: string;
  readonly ageLabel: string; // "3 años" | "2 años"
  readonly parentsLabel: string; // "2 padres vinculados" | "1 padre vinculado" | "sin padres vinculados"
  readonly avatarBg: string;
  readonly avatarText: string;
  readonly badge: ChildBadge | null;
}

export interface ChildProfile extends ChildSummary {
  readonly classroomLabel: string; // "Soles"
  readonly birthDateLabel: string; // "12 mar 2022"
  readonly joinedAtLabel: string; // "feb 2025"
  readonly allergiesNotes: string | null;
  readonly parents: readonly ParentLink[];
}

export interface KidsPageData {
  readonly teacher: TeacherProfile;
  readonly classroom: ClassroomSummary;
  readonly navItems: readonly NavItem[];
  readonly children: readonly ChildSummary[];
}

export interface ChildProfilePageData {
  readonly teacher: TeacherProfile;
  readonly classroom: ClassroomSummary;
  readonly navItems: readonly NavItem[];
  readonly child: ChildProfile;
}

export interface TeacherProfile {
  readonly id: string;
  readonly firstName: string;
  readonly fullName: string;
  readonly initial: string;
  readonly roleLabel: string;
  readonly avatarBg: string;
  readonly avatarText: string;
}

export interface ClassroomSummary {
  readonly id: string;
  readonly badgeLabel: string;
  readonly name: string;
  readonly childrenCount: number;
  readonly dateLabel: string;
}

export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly icon: NavIconName;
  readonly active?: boolean;
}

export interface FeedPost {
  readonly id: string;
  readonly authorName: string;
  readonly authorInitial?: string;
  readonly authorIcon?: "megaphone";
  readonly avatarBg: string;
  readonly avatarText: string;
  readonly timeLabel: string;
  readonly publishedByLabel: string;
  readonly category: PostCategory;
  readonly recipientLabel: string;
  readonly content: string;
  readonly photoCaption?: string;
  readonly likesCount: number;
  readonly commentsCount: number;
}

export interface HomeFeedPageData {
  readonly teacher: TeacherProfile;
  readonly classroom: ClassroomSummary;
  readonly navItems: readonly NavItem[];
  readonly posts: readonly FeedPost[];
}
