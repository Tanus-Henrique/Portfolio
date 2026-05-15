// Script de diagnóstico da API do GitHub usada pelo portfólio.
// Roda com: node scripts/test-github-api.mjs

const USUARIO = 'Tanus-Henrique';
const URL_REPOS = `https://api.github.com/users/${USUARIO}/repos?sort=updated&per_page=100`;
const URL_RATE_LIMIT = 'https://api.github.com/rate_limit';
const URL_STATUS = 'https://www.githubstatus.com/api/v2/status.json';

const cores = {
  ok: '\x1b[32m',
  erro: '\x1b[31m',
  aviso: '\x1b[33m',
  info: '\x1b[36m',
  reset: '\x1b[0m',
  negrito: '\x1b[1m'
};

function log(cor, simbolo, mensagem) {
  console.log(`${cores[cor]}${simbolo}${cores.reset} ${mensagem}`);
}

function titulo(texto) {
  console.log(`\n${cores.negrito}${cores.info}━━━ ${texto} ━━━${cores.reset}`);
}

async function testarStatusGithub() {
  titulo('1. STATUS GERAL DO GITHUB');
  try {
    const resposta = await fetch(URL_STATUS);
    const dados = await resposta.json();
    const indicador = dados.status?.indicator ?? 'desconhecido';
    const descricao = dados.status?.description ?? 'sem descrição';

    if (indicador === 'none') {
      log('ok', '✓', `GitHub operacional — ${descricao}`);
      return true;
    }
    log('aviso', '⚠', `Status: ${indicador} — ${descricao}`);
    return false;
  } catch (erro) {
    log('erro', '✗', `Falha ao consultar status: ${erro.message}`);
    return false;
  }
}

async function testarRateLimit() {
  titulo('2. RATE LIMIT DA API');
  try {
    const resposta = await fetch(URL_RATE_LIMIT);
    if (!resposta.ok) {
      log('erro', '✗', `Resposta HTTP ${resposta.status}`);
      return false;
    }
    const dados = await resposta.json();
    const core = dados.resources.core;
    const restante = core.remaining;
    const limite = core.limit;
    const reset = new Date(core.reset * 1000);
    const minutosResta = Math.ceil((reset - new Date()) / 60000);

    if (restante === 0) {
      log('erro', '✗', `Rate limit ESTOURADO (0/${limite})`);
      log('aviso', '→', `Libera em ${minutosResta} min (${reset.toLocaleTimeString()})`);
      log('info', 'ℹ', 'Causa do "Failed to fetch" — esperar ou criar token.');
      return false;
    }

    if (restante < 10) {
      log('aviso', '⚠', `Rate limit baixo: ${restante}/${limite} restantes`);
    } else {
      log('ok', '✓', `Rate limit OK: ${restante}/${limite} requisições disponíveis`);
    }
    log('info', 'ℹ', `Reset às ${reset.toLocaleTimeString()}`);
    return true;
  } catch (erro) {
    log('erro', '✗', `Falha de rede: ${erro.message}`);
    log('aviso', '→', 'Sem conexão com api.github.com — pode ser firewall/proxy/DNS');
    return false;
  }
}

async function testarUsuario() {
  titulo(`3. USUÁRIO @${USUARIO}`);
  try {
    const resposta = await fetch(`https://api.github.com/users/${USUARIO}`);

    if (resposta.status === 404) {
      log('erro', '✗', `Usuário '${USUARIO}' não existe no GitHub`);
      return false;
    }
    if (resposta.status === 403) {
      log('erro', '✗', 'HTTP 403 — bloqueado (rate limit ou ban)');
      return false;
    }
    if (!resposta.ok) {
      log('erro', '✗', `Status HTTP ${resposta.status}`);
      return false;
    }

    const dados = await resposta.json();
    log('ok', '✓', `Usuário encontrado: ${dados.name || dados.login}`);
    log('info', 'ℹ', `Repos públicos: ${dados.public_repos}`);
    return true;
  } catch (erro) {
    log('erro', '✗', `Falha: ${erro.message}`);
    return false;
  }
}

async function testarListaRepos() {
  titulo('4. LISTA DE REPOSITÓRIOS');
  try {
    const inicio = Date.now();
    const resposta = await fetch(URL_REPOS, {
      headers: { Accept: 'application/vnd.github.mercy-preview+json' }
    });
    const tempo = Date.now() - inicio;

    if (!resposta.ok) {
      log('erro', '✗', `HTTP ${resposta.status} ${resposta.statusText}`);
      const corpo = await resposta.text();
      console.log(`  ${cores.aviso}Resposta:${cores.reset} ${corpo.slice(0, 200)}`);
      return false;
    }

    const repos = await resposta.json();
    const visiveis = repos.filter((r) => !r.fork && !r.archived);

    log('ok', '✓', `${repos.length} repositórios retornados em ${tempo}ms`);
    log('info', 'ℹ', `${visiveis.length} visíveis no portfólio (sem forks/arquivados)`);

    console.log(`\n  ${cores.negrito}Top 8 que aparecem no site:${cores.reset}`);
    visiveis.slice(0, 8).forEach((repo, i) => {
      const lang = repo.language ? ` [${repo.language}]` : '';
      console.log(`  ${cores.info}${(i + 1).toString().padStart(2)}.${cores.reset} ${repo.name}${lang}`);
    });
    return true;
  } catch (erro) {
    log('erro', '✗', `Erro de rede: ${erro.message}`);
    log('aviso', '→', 'Confirma conexão com a internet e firewall');
    return false;
  }
}

async function executar() {
  console.log(`${cores.negrito}\n╔════════════════════════════════════════════════╗`);
  console.log(`║  DIAGNÓSTICO DA API DO GITHUB — PORTFÓLIO TH   ║`);
  console.log(`╚════════════════════════════════════════════════╝${cores.reset}`);

  const statusOk = await testarStatusGithub();
  const rateOk = await testarRateLimit();
  const userOk = await testarUsuario();
  const reposOk = await testarListaRepos();

  titulo('RESUMO');
  console.log(`  ${statusOk ? '✓' : '✗'} Status do GitHub`);
  console.log(`  ${rateOk ? '✓' : '✗'} Rate limit disponível`);
  console.log(`  ${userOk ? '✓' : '✗'} Usuário acessível`);
  console.log(`  ${reposOk ? '✓' : '✗'} Lista de repos`);

  const tudoOk = statusOk && rateOk && userOk && reposOk;
  console.log('');
  if (tudoOk) {
    log('ok', '✓', `${cores.negrito}TUDO FUNCIONANDO. Se o site ainda não carrega, é problema de CORS/JS.${cores.reset}`);
  } else {
    log('erro', '✗', `${cores.negrito}Algum teste falhou. Veja os detalhes acima.${cores.reset}`);
  }
  console.log('');
}

executar();