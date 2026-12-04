/**
 * Clientes reais e projetos autorais, todos no ar. Cada um tem a gravação do site rolando
 * (public/midia/projetos/<slug>.mp4, 960x600, ~20 s em loop) e o pôster (<slug>.webp, 1º quadro).
 * Gravado com Chrome headless + GPU (Page.startScreencast) rolando com a roda do mouse.
 */
export type Project = {
  slug: string
  name: string
  niche: string
  description: string
  url: string
  domain: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'la-music',
    name: 'LA Music',
    niche: 'Produtora de videoclipe e publicidade',
    description: 'Uma lente que se monta, abre o diafragma e leva o visitante para dentro do estúdio, até o pedido de orçamento.',
    url: 'https://la-music.tayson-team.workers.dev/',
    domain: 'la-music.tayson-team.workers.dev',
  },
  {
    slug: 'pacci-planejados',
    name: 'Pacci Planejados',
    niche: 'Móveis planejados',
    description: 'O móvel se monta peça por peça na rolagem, e o cliente escolhe o acabamento vendo o resultado na hora.',
    url: 'https://pacci-planejados.tayson-team.workers.dev/',
    domain: 'pacci-planejados.tayson-team.workers.dev',
  },
  {
    slug: 'revive-decor',
    name: 'revivè decor',
    niche: 'Reforma completa de studios · São Paulo, SP',
    description: 'Um studio vazio ganha piso, parede e móveis enquanto a página desce, e as obras reais voltam a ter cor.',
    url: 'https://revive-decor.tayson-team.workers.dev/',
    domain: 'revive-decor.tayson-team.workers.dev',
  },
  {
    slug: 'dobraria',
    name: 'Dobraria',
    niche: 'Livraria independente · projeto autoral',
    description: 'Uma folha em branco vira livro, cai no meio de mil outros e chega à estante do leitor.',
    url: 'https://dobraria.tayson-team.workers.dev/',
    domain: 'dobraria.tayson-team.workers.dev',
  },
  {
    slug: 'ryu',
    name: 'RYŪ',
    niche: 'Ateliê de tatuagem oriental · projeto autoral',
    description: 'O dragão nasce no papel, ganha cor e vai para a pele, com parede de flash e agendamento pelo WhatsApp.',
    url: 'https://ryu.tayson-team.workers.dev/',
    domain: 'ryu.tayson-team.workers.dev',
  },
  {
    slug: 'engobe',
    name: 'Engobe',
    niche: 'Estúdio de cerâmica · projeto autoral',
    description: 'Do barro ao vaso em 21 dias, com esmaltes para testar e um vaso montado sob medida que vira pedido.',
    url: 'https://engobe.tayson-team.workers.dev/',
    domain: 'engobe.tayson-team.workers.dev',
  },
]
