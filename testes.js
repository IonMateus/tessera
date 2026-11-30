/* Téssera · testes automáticos (o site não usa este arquivo)
   Script usado para testar o index.html num navegador de verdade (Chromium, sem janela, via Playwright).
   Ele usa o site como uma pessoa usaria: clica em "Fazer por mim" até o fim de cada família, abre telas,
   troca de idioma e confere os resultados. O método e os resultados estão em TESTES.md. */
const { chromium, devices } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, 'index.html') + '?rapido'; // ?rapido encurta as animações

let falhas = 0;
const confere = (nome, ok, detalhe = '') => { if (!ok) falhas++; console.log(`${ok ? '✓' : '✗'} ${nome}${detalhe ? '  (' + detalhe + ')' : ''}`); };

(async () => {
  const navegador = await chromium.launch();
  const erros = [];

  async function abrir(opcoes = {}, idioma = 'en') {
    const ctx = await navegador.newContext(opcoes);
    const p = await ctx.newPage();
    p.on('pageerror', e => erros.push(e.message));
    await p.goto(URL);
    await p.evaluate(l => { localStorage.clear(); localStorage.setItem('tessera.idioma', l); }, idioma);
    await p.goto(URL);
    return p;
  }
  const js = (p, f, a) => p.evaluate(f, a);
  const espera = (p, ms) => p.waitForTimeout(ms);
  const fecharJanela = p => js(p, () => { ui.modal = null; renderModal(); });
  async function fazerPorMim(p, vezes = 60) {
    for (let i = 0; i < vezes; i++) {
      if (await js(p, () => Guia.passo().fim)) return;
      await p.click('[data-a=fazer]:visible');
      await p.waitForFunction(() => !ui.robo, null, { timeout: 20000 });
      await espera(p, 40);
      if (await js(p, () => !!ui.modal)) await fecharJanela(p);
    }
  }
  const caso = p => js(p, () => { const c = casoAtual(); return { estado: c.estado, resumo: c.resumo,
    partes: Object.fromEntries(c.trilhas.map(t => [P(t.pid).nome.split(' ')[0], t.estado])),
    execucoes: c.execucoes.map(e => ({ quem: P(e.pid).nome.split(' ')[0], tipo: e.tipo, cotas: e.cotas, liquido: e.liquido })),
    encaminhadas: c.encaminhamentos.map(e => ({ quem: e.pid ? P(e.pid).nome.split(' ')[0] : null, cotas: e.cotas, motivo: e.motivo })) }; });

  /* 1. Família Almeida, do começo ao fim */
  console.log('\n1. Família Almeida (do começo ao fim, com "Fazer por mim")');
  let p = await abrir();
  await p.click('[data-a=iniciar][data-v=ALMEIDA]');
  await fazerPorMim(p);
  let c = await caso(p);
  confere('caso encerrado', c.estado === 'ENCERRADO', c.estado);
  confere('as 1.000 cotas foram para os herdeiros, nada sobrou', c.resumo.total === 1000 && c.resumo.executadas === 1000 && c.resumo.residuo === 0 && c.resumo.confere);
  confere('Ana manteve 600 cotas e Tiago manteve 400', JSON.stringify(c.execucoes.map(e => [e.quem, e.tipo, e.cotas])) === JSON.stringify([['Ana', 'PORTABILIDADE', 600], ['Tiago', 'PORTABILIDADE', 400]]));
  confere('a corrente da auditoria está íntegra', await js(p, () => verificarCadeia().ok));
  confere('o estado do caso pode ser refeito só com a auditoria', await js(p, () => reconstruir().every(x => x.ok)));
  const faltasAlmeida = await js(p, () => I18N.faltando());

  /* 2. Família Duarte, do começo ao fim */
  console.log('\n2. Família Duarte (menor de idade, reserva de herdeiros e "só resgate")');
  await p.goto(URL); await js(p, () => localStorage.removeItem(LS_KEY)); await p.goto(URL);
  await p.click('[data-a=iniciar][data-v=DUARTE]');
  await fazerPorMim(p);
  c = await caso(p);
  confere('caso encerrado', c.estado === 'ENCERRADO', c.estado);
  confere('Lucas (19 anos, maioridade aos 21): 600 cotas vão para atendimento jurídico', c.encaminhadas.some(e => e.quem === 'Lucas' && e.cotas === 600 && e.motivo === 'MENOR_REQUER_REPRESENTACAO'));
  confere('Bruno (não é herdeiro): 400 cotas reservadas aos herdeiros', c.encaminhadas.some(e => e.quem === 'Bruno' && e.cotas === 400 && e.motivo === 'RESERVA_HERDEIROS'));
  confere('Bruno mora onde só se pode resgatar: resgatou 1.000 cotas, US$ 116.400 líquidos', c.execucoes.length === 1 && c.execucoes[0].quem === 'Bruno' && c.execucoes[0].tipo === 'RESGATE' && c.execucoes[0].cotas === 1000 && c.execucoes[0].liquido === 11640000);
  confere('a soma bate: 1.000 transferidas + 1.000 em atendimento jurídico = 2.000', c.resumo.total === 2000 && c.resumo.executadas === 1000 && c.resumo.encaminhadas === 1000 && c.resumo.confere);
  confere('a corrente da auditoria está íntegra', await js(p, () => verificarCadeia().ok));

  /* 3. Informe para o imposto de renda */
  console.log('\n3. Informe para o imposto de renda');
  await js(p, () => { const e = casoAtual().execucoes[0]; S.persona = e.pid; render(); ui.modal = { tipo: 'escolha', tipoSaida: e.tipo, fase: 'res', etapas: [], r: { ok: true, execucao: e } }; renderModal(); });
  await p.click('[data-a=abrirInforme]'); await espera(p, 300);
  const informe = (await p.textContent('#informe')).replace(/\s+/g, ' ');
  confere('o informe abre por cima da confirmação', await js(p, () => !!ui.informe && ui.modal?.tipo === 'escolha'));
  confere('mostra bruto, taxa e líquido do resgate', informe.includes('US$ 120,000.00') && informe.includes('US$ 3,600.00') && informe.includes('US$ 116,400.00'));
  await p.click('[data-a=fecharInforme]');
  confere('fecha sem fechar a confirmação', await js(p, () => !ui.informe && ui.modal?.tipo === 'escolha'));
  await fecharJanela(p);
  const faltasDuarte = await js(p, () => I18N.faltando());

  /* 4. Herdeiro que não responde */
  console.log('\n4. Herdeiro que não responde (Tiago some)');
  await p.goto(URL); await js(p, () => localStorage.removeItem(LS_KEY)); await p.goto(URL);
  await p.click('[data-a=iniciar][data-v=ALMEIDA]');
  await fazerPorMim(p, 7);                                                  // até Ana enviar os documentos
  await p.click('#relogio [data-a=relogio][data-v="7"]'); await espera(p, 50);   // 7 dias: lembrete
  await p.click('#relogio [data-a=relogio][data-v="7"]'); await espera(p, 50);   // 14 dias: consultor
  await p.click('#relogio [data-a=relogio][data-v=prox]'); await espera(p, 80);  // fim do prazo de contestação
  await p.click('[data-a=persona][data-v=p09]'); await p.click('[data-a=revisao]'); await espera(p, 700); // analista: uma prorrogação
  confere('a analista dá uma única prorrogação, e a Ana segue normalmente', await js(p, () => !!trilhaDe(casoAtual(), 'p03').prorrogado_ate && trilhaDe(casoAtual(), 'p02').estado === 'AGUARDANDO_ESCOLHA'));
  await p.click('#relogio [data-a=relogio][data-v=prox]'); await espera(p, 80);  // fim do prazo extra
  await p.click('[data-a=persona][data-v=p09]');
  confere('no fim do prazo extra, a única opção é o atendimento jurídico', await js(p, () => [...document.querySelectorAll('input[name=dec]')].map(x => x.value).join() === 'ENCAMINHAR_PARTE'));
  await p.click('[data-a=revisao]'); await espera(p, 800); await fecharJanela(p);
  await fazerPorMim(p);
  c = await caso(p);
  confere('Ana recebe 600 e as 400 do Tiago ficam reservadas no atendimento jurídico', c.estado === 'ENCERRADO' && c.resumo.executadas === 600 && c.resumo.encaminhadas === 400 && c.resumo.confere);

  /* 5. Prova das regras e invasor */
  console.log('\n5. Prova das regras e invasor');
  await js(p, () => go('auditoria')); await espera(p, 200);
  await js(p, () => A.provar());
  await p.waitForFunction(() => ui.prova && !ui.prova.rodando, null, { timeout: 120000 });
  const prova = await js(p, () => ({ acoes: ui.prova.acoes, recusadas: ui.prova.recusadas, execucoes: ui.prova.execs, foraDaRegra: ui.prova.violacoes.length }));
  confere('200 histórias: 11.795 ações, 5.743 recusadas, 400 execuções', prova.acoes === 11795 && prova.recusadas === 5743 && prova.execucoes === 400, JSON.stringify(prova));
  confere('nenhuma transferência fora da regra', prova.foraDaRegra === 0);
  await js(p, () => A.adulterar());
  const quebra = await js(p, () => verificarCadeia());
  confere('um invasor muda um registro antigo: a corrente quebra e mostra onde', !quebra.ok && quebra.quebra > 0, 'quebra no registro ' + quebra.quebra);
  await js(p, () => A.desfazerAdult());
  confere('desfeita a mudança, a corrente volta a conferir', await js(p, () => verificarCadeia().ok));

  /* 6. Idiomas */
  console.log('\n6. Idiomas');
  const faltas = [...new Set([...faltasAlmeida, ...faltasDuarte, ...(await js(p, () => I18N.faltando()))])].filter(t => !/^[0-9a-f]{12,}$|^TB\d+$|^“|Téssera ·/.test(t));
  confere('em inglês, nenhum texto ficou sem tradução', faltas.length === 0, faltas.slice(0, process.env.TODAS ? 999 : 3).join(' | '));
  await p.click('[data-a=idioma][data-v=pt]'); await espera(p, 200);
  const emPt = await js(p, () => document.body.innerText);
  confere('em português, nada aparece em inglês', !/\b(the|your|shares|ruling|holder|trusted|Do it for me)\b/.test(emPt));
  await p.click('[data-a=idioma][data-v=en]'); await espera(p, 200);
  confere('a troca de idioma funciona sem recarregar', /Audit trail|Rule book/.test(await js(p, () => document.body.innerText)));
  await p.context().close();

  /* 7. Celular */
  console.log('\n7. Celular (iPhone 13)');
  p = await abrir({ ...devices['iPhone 13'] });
  const larguras = {};
  larguras.inicio = await js(p, () => document.documentElement.scrollWidth);
  await p.click('[data-a=iniciar][data-v=DUARTE]'); await espera(p, 200);
  await fazerPorMim(p, 12);
  larguras.demonstracao = await js(p, () => document.documentElement.scrollWidth);
  for (const pagina of ['regras', 'auditoria', 'verificar']) { await js(p, g => go(g), pagina); await espera(p, 200); larguras[pagina] = await js(p, () => document.documentElement.scrollWidth); }
  confere('nenhuma página tem rolagem lateral', Object.values(larguras).every(w => w <= 390), JSON.stringify(larguras));
  await p.context().close();

  console.log('');
  confere('nenhum erro no console do navegador', erros.length === 0, erros.slice(0, 2).join(' | '));
  console.log(falhas ? `\n${falhas} teste(s) falharam.` : '\nTodos os testes passaram.');
  await navegador.close();
  process.exit(falhas ? 1 : 0);
})();
