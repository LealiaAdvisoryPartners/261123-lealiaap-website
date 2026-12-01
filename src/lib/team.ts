import ricardoPhoto from "@/assets/Ricardo_cut.jpeg";
import duartePhoto from "@/assets/Duarte_cut.jpeg";

export interface TeamMember {
  /** Âncora da página /team (ex.: /team#duarte-rocha-pereira). */
  id: string;
  /** Sufixo do @id schema.org (`${BASE_URL}/#${schemaId}`). */
  schemaId: string;
  name: string;
  jobTitle: string;
  email: string;
  /** Identificador do perfil: linkedin.com/in/<handle>. */
  linkedinHandle: string;
  /** Telefone em formato E.164 (href tel:) e formatado para leitura. */
  phone: string;
  phoneDisplay: string;
  image: string;
  /** Prefixo da chave da apresentação curta (`${bioKey}.p1`); o percurso está em translations/team-profile.ts. */
  bioKey: string;
}

export const TEAM: TeamMember[] = [
  {
    id: "ricardo-nascimento-ferreira",
    schemaId: "ricardo-ferreira",
    name: "Ricardo Nascimento Ferreira",
    jobTitle: "Managing Partner",
    email: "ricardo.ferreira@lealiaap.com",
    linkedinHandle: "ricardo-a-n-ferreira",
    phone: "+351917179408",
    phoneDisplay: "+351 917 179 408",
    image: ricardoPhoto,
    bioKey: "teampage.bio1",
  },
  {
    id: "duarte-rocha-pereira",
    schemaId: "duarte-pereira",
    name: "Duarte Rocha Pereira",
    jobTitle: "Managing Partner",
    email: "duarte.pereira@lealiaap.com",
    linkedinHandle: "duarte-rocha-pereira",
    phone: "+351935882323",
    phoneDisplay: "+351 935 882 323",
    image: duartePhoto,
    bioKey: "teampage.bio2",
  },
];

/** URL canónico do perfil LinkedIn (com barra final). */
export const linkedinUrl = (m: TeamMember) => `https://www.linkedin.com/in/${m.linkedinHandle}/`;
