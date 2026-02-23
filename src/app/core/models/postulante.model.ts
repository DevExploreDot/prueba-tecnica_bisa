export interface Postulante {
  nombres: string;
  apellidos: string;
  ci: string;
  expedicion: string;
  celular: string;
  direccion: string;
  githubUser: string;
  fechaNacimiento: string;
  repositoriosSeleccionados: GithubRepo[];
}


export interface GithubRepo {
  id: number;
  name: string;
  description: string;
  stargazers_count: number;
  html_url: string;
}
