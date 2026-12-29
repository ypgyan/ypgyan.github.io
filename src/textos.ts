import { getCollection } from 'astro:content';
export const textos = async () => (await getCollection('blog')).sort((a, b) => +b.data.data - +a.data.data);
export const projetos = async () => (await getCollection('projetos')).sort((a, b) => a.data.ordem - b.data.ordem);
