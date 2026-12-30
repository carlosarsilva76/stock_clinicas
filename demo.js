/* ============================================================
   Stock Clínicas 2027 · MODO DEMONSTRAÇÃO
   Abre a app com  ?demo  no fim do endereço (ex.: …/stock2027/?demo).
   Tudo funciona em memória, com dados fictícios: serve para formação
   da equipa e para testar sem tocar no stock real.
   Implementa as mesmas funções que realDb() no index.html, com as
   mesmas regras das funções SQL (stk_movimentar, stk_anular, …).
   ============================================================ */
window.demoDb = function(){
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-'+Math.random().toString(36).slice(2));
  const now = () => new Date().toISOString();
  const daysAgo = d => new Date(Date.now()-d*864e5).toISOString();
  const clone = o => JSON.parse(JSON.stringify(o));
  const wait = v => new Promise(r=>setTimeout(()=>r(clone(v)),60));
  const fail = m => Promise.reject(new Error(m));

  const CL = ['Paredes','Póvoa de Lanhoso'];
  const users = {
    'paredes@demo':  {user_id:'u-par', nome:'Paredes', papel:'clinica', clinica:'Paredes', email:'paredes@demo'},
    'povoa@demo':    {user_id:'u-pov', nome:'Póvoa', papel:'clinica', clinica:'Póvoa de Lanhoso', email:'povoa@demo'},
    'admin@demo':    {user_id:'u-adm', nome:'Administrador', papel:'admin', clinica:null, email:'admin@demo'},
  };
  let me = null;
  try{ const s=sessionStorage.getItem('stk27_demo_user'); if(s && users[s]) me=users[s]; }catch(e){}

  const P = [
    ['Luvas nitrilo M','Descartáveis','cx','Douromed','LN-M100',[3,9],[4,4],'Gaveta 1',9],
    ['Babetes','Descartáveis','pct','Dentalexpress','BB-500',[6,2],[3,3],'Gaveta 1',5],
    ['Articaína 4% 1:100.000','Anestesia','tablet','Douromed','ART-50',[7,20],[10,10],'Gaveta 2',9],
    ['Agulhas 30G curtas','Anestesia','cx','Douromed','AG30C',[5,5],[2,2],'Gaveta 2',2],
    ['Compósito A2 seringa','Dentisteria','un','Dentalexpress','CMP-A2',[4,1],[3,3],'Gaveta 3',4],
    ['Adesivo universal','Dentisteria','fr','Dentalexpress','ADU-5',[2,2],[1,1],'Gaveta 3',1],
    ['Ácido ortofosfórico','Dentisteria','ml','Douromed','916-9124',[3,2],[1,1],'Gaveta 3',1],
    ['Rolos de algodão','Descartáveis','pct','Douromed','RA-300',[8,6],[3,3],'Gaveta 1',4],
    ['Sugadores','Descartáveis','pct','Dentalexpress','SUG-100',[2,7],[3,3],'Gaveta 1',6],
    ['Máscaras cirúrgicas','Proteção','cx','Douromed','MSC-50',[10,4],[3,3],'Armário A',5],
    ['Fio de sutura 4/0','Cirurgia','cx','Douromed','SUT-40',[1,3],[1,1],'Gaveta 5',1],
    ['Pasta de profilaxia','Higiene oral','fr','Dentalexpress','PP-200',[3,2],[1,1],'Gaveta 4',2],
    ['Hipoclorito 5,25%','Endodontia','fr','Dentalexpress','HIP-500',[2,1],[1,1],'Gaveta 6',1],
    ['Limas K 25 mm','Endodontia','lima','Douromed','LK25',[24,18],[2,2],'Gaveta 6',3],
    ['Copos descartáveis','Descartáveis','pct','Dentalexpress','CP-100',[12,8],[4,4],'Armário A',6],
    ['Luvas nitrilo S','Descartáveis','cx','Douromed','LN-S100',[2,3],[3,3],'Gaveta 1',5],
    ['Luvas nitrilo L','Descartáveis','cx','Douromed','LN-L100',[1,2],[2,2],'Gaveta 1',3],
    ['Toalhetes desinfetantes','Desinfeção','emb','Douromed','TD-120',[2,1],[3,3],'Armário A',4],
    ['Desinfetante superfícies 1L','Desinfeção','fr','Douromed','DS-1000',[1,2],[2,2],'Armário A',2],
    ['Mangas de esterilização 75mm','Esterilização','rolo','Douromed','ME-75',[0,1],[1,1],'Armário B',1],
    ['Mangas de esterilização 150mm','Esterilização','rolo','Douromed','ME-150',[1,0],[1,1],'Armário B',1],
    ['Indicadores químicos','Esterilização','cx','Douromed','IQ-250',[1,1],[1,1],'Armário B',1],
    ['Toucas descartáveis','Proteção','pct','Douromed','TC-100',[1,3],[2,2],'Armário A',2],
    ['Viseiras','Proteção','un','Douromed','VIS-10',[4,2],[3,3],'Armário A',1],
    ['Lâminas de bisturi nº15','Cirurgia','cx','Douromed','LB-15',[1,1],[1,1],'Gaveta 5',1],
    ['Compressas 5x5','Cirurgia','pct','Douromed','CMP-55',[3,2],[4,4],'Gaveta 5',4],
    ['Pontas de aspiração cirúrgica','Cirurgia','pct','Douromed','PAC-25',[1,0],[1,1],'Gaveta 5',1],
    ['Cones de papel 25','Endodontia','cx','Douromed','CP-25',[1,2],[1,1],'Gaveta 6',1],
    ['Gelo instantâneo','Descartáveis','un','Dentalexpress','GEL-24',[6,11],[2,2],'Armário A',3],
  ];
  const produtos=[], stock=[], movs=[], variantes=[];
  P.forEach((p,i)=>{
    const id=uid();
    produtos.push({id,nome:p[0],alcunha:null,categoria:p[1],unidade:p[2],fornecedor:p[3],referencia:p[4],codigo:'P'+String(i+1).padStart(4,'0'),codigo_barras:i===0?'5601234567890':null,foto_url:null,ativo:true});
    variantes.push({id:uid(),produto_id:id,nome_comercial:p[0],codigo:p[4],unidades_embalagem:({'GEL-24':24,'LK25':6,'ART-50':5}[p[4]]||1)});
    CL.forEach((c,ci)=>{
      stock.push({id:uid(),produto_id:id,clinica:c,quantidade:p[5][ci],minimo:p[6][ci],maximo:null,localizacao:p[7],validade:i===2?new Date(Date.now()+40*864e5).toISOString().slice(0,10):i===4?new Date(Date.now()+25*864e5).toISOString().slice(0,10):null,etiqueta_em:i<4?daysAgo(3):null});
      for(let k=0;k<3;k++) movs.push({id:uid(),grupo:uid(),produto_id:id,clinica:c,tipo:'saida',quantidade:Math.max(1,Math.round(p[8]/3)),perfil:ci?'Póvoa':'Paredes',origem:'app',anulado:false,criado_em:daysAgo(5+k*20),saldo_antes:null,saldo_apos:null});
      movs.push({id:uid(),grupo:uid(),produto_id:id,clinica:c,tipo:'entrada',quantidade:6,preco:+(3+i*1.7).toFixed(2),fornecedor:p[3],perfil:'Fatura',origem:'fatura',anulado:false,criado_em:daysAgo(30),saldo_antes:null,saldo_apos:null});
    });
  });
  const fornecedores=[{id:uid(),nome:'Douromed',email:'encomendas@douromed.exemplo',whatsapp:'',prazo_dias:5},{id:uid(),nome:'Dentalexpress',email:'',whatsapp:'351900000000',prazo_dias:7},{id:uid(),nome:'Henry Schein',email:'pedidos@henryschein.exemplo',whatsapp:'',prazo_dias:4}];
  const pid = n => produtos.find(p=>p.nome===n).id;
  const kits=[
    {id:uid(),nome:'Destartarização',icone:'🪥',ordem:1,ativo:true,itens:[['Babetes',1],['Sugadores',1],['Pasta de profilaxia',0.1],['Copos descartáveis',1]]},
    {id:uid(),nome:'Restauração',icone:'🦷',ordem:2,ativo:true,itens:[['Articaína 4% 1:100.000',0.1],['Agulhas 30G curtas',0.01],['Compósito A2 seringa',0.25],['Adesivo universal',0.05],['Ácido ortofosfórico',0.5],['Rolos de algodão',0.05],['Sugadores',0.02]]},
    {id:uid(),nome:'Extração simples',icone:'🩺',ordem:3,ativo:true,itens:[['Articaína 4% 1:100.000',0.2],['Agulhas 30G curtas',0.02],['Fio de sutura 4/0',0.08]]},
  ].map(k=>({...k,itens:k.itens.map(([n,q])=>({kit_id:k.id,produto_id:pid(n),quantidade:q}))}));
  // Encomenda grande de exemplo (uma por clínica), já marcada como Encomendado
  const encomendas=[];
  const GRANDE=[['Luvas nitrilo M',10],['Luvas nitrilo S',6],['Luvas nitrilo L',4],['Articaína 4% 1:100.000',20],['Agulhas 30G curtas',3],
    ['Ácido ortofosfórico',2],['Rolos de algodão',6],['Máscaras cirúrgicas',6],['Fio de sutura 4/0',2],['Limas K 25 mm',18],
    ['Toalhetes desinfetantes',6],['Desinfetante superfícies 1L',4],['Mangas de esterilização 75mm',2],['Mangas de esterilização 150mm',2],
    ['Indicadores químicos',1],['Toucas descartáveis',4],['Viseiras',5],['Lâminas de bisturi nº15',2],['Compressas 5x5',8],
    ['Pontas de aspiração cirúrgica',2],['Cones de papel 25',3]];
  CL.forEach(c=>{ const id=uid(); encomendas.push({id,clinica:c,fornecedor:'Douromed',estado:'pedida',criado_em:daysAgo(3),
    itens:GRANDE.map(([n,q])=>({id:uid(),encomenda_id:id,produto_id:pid(n),quantidade:q,recebido:0}))}); });
  // "Pedir" de exemplo na Póvoa (mesmo sem estar abaixo do mínimo)
  [['Babetes',3],['Pasta de profilaxia',2]].forEach(([n,q])=>{ const x=stock.find(y=>y.produto_id===pid(n)&&y.clinica==='Póvoa de Lanhoso'); if(x){ x.pedido_qtd=q; x.pedido_em=daysAgo(1); x.pedido_por='Póvoa'; } });
  // Cotação de exemplo em Paredes: Douromed e Dentalexpress já responderam, Henry Schein ainda não
  const cotacoes=[];
  { const id=uid(), P2=[['Luvas nitrilo M',10,7.90,8.40],['Máscaras cirúrgicas',6,3.10,2.85],['Compósito A2 seringa',4,null,18.50],['Rolos de algodão',6,2.20,2.35],['Agulhas 30G curtas',3,9.80,9.40]];
    cotacoes.push({id,clinica:'Paredes',estado:'aberta',fornecedores:['Douromed','Dentalexpress','Henry Schein'],criado_em:daysAgo(2),
      itens:P2.map(([n,q,a,b])=>{ const iid=uid(); return {id:iid,cotacao_id:id,produto_id:pid(n),quantidade:q,
        precos:[a!=null&&{item_id:iid,fornecedor:'Douromed',preco:a},b!=null&&{item_id:iid,fornecedor:'Dentalexpress',preco:b}].filter(Boolean)}; })}); }
  const desejos=[{id:uid(),texto:'Espelhos intraorais',tipo:'compra',qtd:4,clinica:'Paredes',perfil:'Paredes',feito:false},{id:uid(),texto:'Scanner intraoral',tipo:'desejo',qtd:1,clinica:'Paredes',perfil:'Administrador',feito:false}];

  const pode = c => me && (me.papel==='admin' || me.clinica===c);
  const stk = (p,c) => { let s=stock.find(x=>x.produto_id===p&&x.clinica===c); if(!s){ s={id:uid(),produto_id:p,clinica:c,quantidade:0,minimo:0,maximo:null,localizacao:null,validade:null,etiqueta_em:null}; stock.push(s); } return s; };

  function vstock(c){
    const since90=Date.now()-90*864e5;
    return stock.filter(s=>(!c||s.clinica===c)).map(s=>{ const p=produtos.find(x=>x.id===s.produto_id); if(!p||!p.ativo) return null;
      const sai=movs.filter(m=>m.produto_id===p.id&&m.clinica===s.clinica&&m.tipo==='saida'&&!m.anulado&&new Date(m.criado_em)>=since90).reduce((a,m)=>a+(+m.quantidade),0);
      const ent=movs.filter(m=>m.produto_id===p.id&&m.tipo==='entrada'&&m.preco!=null&&!m.anulado).sort((a,b)=>b.criado_em.localeCompare(a.criado_em))[0];
      const q=+s.quantidade||0, mn=+s.minimo||0;
      return {stock_id:s.id,clinica:s.clinica,quantidade:q,minimo:mn,maximo:s.maximo,localizacao:s.localizacao,validade:s.validade,etiqueta_em:s.etiqueta_em,
        produto_id:p.id,nome:p.nome,alcunha:p.alcunha,categoria:p.categoria,unidade:p.unidade,referencia:p.referencia,fornecedor:p.fornecedor,codigo:p.codigo,codigo_barras:p.codigo_barras,foto_url:p.foto_url,
        consumo_mensal:+(sai/3).toFixed(2), ultimo_preco:ent?ent.preco:null, abaixo_minimo:mn>0&&q<=mn,
        sugestao_encomenda:Math.max(0,(s.maximo||mn*2)-q), pedido_qtd:s.pedido_qtd||null, pedido_em:s.pedido_em||null, pedido_por:s.pedido_por||null};
    }).filter(Boolean).sort((a,b)=>a.nome.localeCompare(b.nome,'pt'));
  }
  function mover(m){
    if(!me) throw new Error('Esta conta não tem acesso ao stock.');
    if(!pode(m.clinica)) throw new Error('Sem permissão para a clínica '+m.clinica+'.');
    if(!['entrada','saida','ajuste'].includes(m.tipo)) throw new Error('Tipo inválido');
    if(!(m.qtd>=0) || (m.qtd===0&&m.tipo!=='ajuste')) throw new Error('Quantidade inválida.');
    const s=stk(m.produto_id,m.clinica), antes=+s.quantidade||0;
    const novo=m.tipo==='entrada'?antes+m.qtd:m.tipo==='saida'?Math.max(0,antes-m.qtd):m.qtd;
    s.quantidade=+novo.toFixed(4);
    if(m.tipo==='entrada'&&m.validade&&(!s.validade||m.validade<s.validade)) s.validade=m.validade;
    const grupo=m.grupo||uid();
    movs.push({id:uid(),grupo,produto_id:m.produto_id,clinica:m.clinica,tipo:m.tipo,quantidade:m.qtd,nota:m.nota||null,perfil:me.nome,preco:m.tipo==='entrada'?(m.preco??null):null,fornecedor:m.fornecedor||null,lote:m.lote||null,validade:m.validade||null,origem:m.origem||'app',anulado:false,criado_em:now(),saldo_antes:antes,saldo_apos:s.quantidade,user_id:me.user_id});
    return {grupo,quantidade_nova:s.quantidade};
  }
  const tryP = f => { try{ return wait(f()); }catch(e){ return fail(e.message); } };

  return {
    async session(){ return me?{user:me}:null; },
    async login(email){ const u=users[String(email).trim().toLowerCase()]; if(!u) throw new Error('Invalid login'); me=u; try{ sessionStorage.setItem('stk27_demo_user',email.trim().toLowerCase()); }catch(e){} },
    async logout(){ me=null; try{ sessionStorage.removeItem('stk27_demo_user'); }catch(e){} },
    onSignedOut(){},
    async me(){ return me?clone(me):null; },
    clinicas(){ return wait(CL.map((c,i)=>({nome:c,curto:i?'Póvoa':'Paredes',ordem:i+1}))); },
    stock(c){ return wait(vstock(c)); },
    produtos(){ return wait(produtos.filter(p=>p.ativo).sort((a,b)=>a.nome.localeCompare(b.nome,'pt'))); },
    variantes(p){ return wait(variantes.filter(v=>v.produto_id===p)); },
    variantesTodas(){ return wait(variantes); },
    addVariante(p,n,c,emb){ variantes.push({id:uid(),produto_id:p,nome_comercial:n||null,codigo:c||null,unidades_embalagem:emb||1}); return wait(true); },
    guardarEmb(id,n){ variantes.find(v=>v.id===id).unidades_embalagem=n; return wait(true); },
    delVariante(id){ const i=variantes.findIndex(v=>v.id===id); if(i>=0) variantes.splice(i,1); return wait(true); },
    movs(p,c,n){ return wait(movs.filter(m=>m.produto_id===p&&m.clinica===c).sort((a,b)=>b.criado_em.localeCompare(a.criado_em)).slice(0,n||30)); },
    movsPeriodo(de,ate,c){ return wait(movs.filter(m=>(!c||m.clinica===c)&&m.criado_em.slice(0,10)>=de&&m.criado_em.slice(0,10)<=ate).sort((a,b)=>a.criado_em.localeCompare(b.criado_em))); },
    mover(m){ return tryP(()=>mover(m)); },
    anular(g){ return tryP(()=>{ let n=0;
      movs.filter(m=>m.grupo===g&&!m.anulado).forEach(m=>{
        if(me.papel!=='admin' && (m.user_id!==me.user_id || Date.now()-new Date(m.criado_em)>15*60e3)) throw new Error('Só podes anular os teus próprios movimentos dos últimos 15 minutos.');
        if(m.saldo_antes==null) throw new Error('Este movimento é anterior à versão 2027 e não pode ser anulado automaticamente.');
        const s=stk(m.produto_id,m.clinica); s.quantidade=Math.max(0,+(s.quantidade-(m.saldo_apos-m.saldo_antes)).toFixed(4)); m.anulado=true; n++; });
      return n; }); },
    transferir(p,de,para,q){ return tryP(()=>{
      if(!pode(de)) throw new Error('Sem permissão para a clínica '+de+'.');
      const a=stk(p,de), b=stk(p,para); if(a.quantidade<q) throw new Error(`Stock insuficiente em ${de} (tem ${a.quantidade}).`);
      const g=uid(), t=now();
      movs.push({id:uid(),grupo:g,produto_id:p,clinica:de,tipo:'transferencia',quantidade:q,nota:'Transferência → '+para,perfil:me.nome,origem:'transferencia',anulado:false,criado_em:t,saldo_antes:a.quantidade,saldo_apos:a.quantidade-q,user_id:me.user_id});
      movs.push({id:uid(),grupo:g,produto_id:p,clinica:para,tipo:'transferencia',quantidade:q,nota:'Transferência ← '+de,perfil:me.nome,origem:'transferencia',anulado:false,criado_em:t,saldo_antes:b.quantidade,saldo_apos:b.quantidade+q,user_id:me.user_id});
      a.quantidade-=q; b.quantidade+=q; return g; }); },
    kits(){ return wait(kits.filter(k=>k.ativo)); },
    guardarKit(k){ if(me.papel!=='admin') return fail('Esta conta não tem permissão para isto.');
      let x=kits.find(y=>y.id===k.id); if(!x){ x={id:uid(),ativo:true,ordem:kits.length+1}; kits.push(x); }
      Object.assign(x,{nome:k.nome,icone:k.icone,itens:k.itens.map(i=>({kit_id:x.id,produto_id:i.produto_id,quantidade:i.quantidade}))}); return wait(x.id); },
    apagarKit(id){ const k=kits.find(x=>x.id===id); if(k) k.ativo=false; return wait(true); },
    kitBaixa(id,c,n){ return tryP(()=>{ const k=kits.find(x=>x.id===id), g=uid(); k.itens.forEach(i=>mover({produto_id:i.produto_id,clinica:c,tipo:'saida',qtd:+(i.quantidade*n).toFixed(4),nota:'Kit: '+k.nome,origem:'kit',grupo:g})); return g; }); },
    inventario(c,cont){ return tryP(()=>{ if(!pode(c)) throw new Error('Sem permissão'); const g=uid();
      cont.forEach(x=>{ const s=stk(x.produto_id,c); if(x.quantidade!==s.quantidade) mover({produto_id:x.produto_id,clinica:c,tipo:'ajuste',qtd:x.quantidade,nota:'Inventário',origem:'inventario',grupo:g}); if(x.etiqueta) s.etiqueta_em=now(); });
      return g; }); },
    encomendas(c){ return wait(encomendas.filter(e=>e.clinica===c&&e.estado==='pedida')); },
    criarEncomenda(c,f,itens){ const id=uid(); encomendas.push({id,clinica:c,fornecedor:f,estado:'pedida',criado_em:now(),itens:itens.map(i=>({id:uid(),encomenda_id:id,produto_id:i.produto_id,quantidade:i.quantidade,recebido:0,preco_cotado:i.preco??null,para_clinica:i.para_clinica||null,transferido:false}))});
      itens.forEach(i=>{ const s=stock.find(x=>x.produto_id===i.produto_id&&x.clinica===(i.para_clinica||c)); if(s){ s.pedido_qtd=null; s.pedido_em=null; s.pedido_por=null; } }); // como o gatilho do passo 7
      return wait(id); },
    encomendasAbertas(){ return wait(encomendas.filter(e=>e.estado==='pedida')); },
    porLevar(){ return wait(encomendas.filter(e=>e.estado==='recebida').flatMap(e=>e.itens.filter(i=>i.para_clinica&&i.para_clinica!==e.clinica&&!i.transferido&&i.recebido>0)
      .map(i=>({id:i.id,produto_id:i.produto_id,recebido:i.recebido,para_clinica:i.para_clinica,de:e.clinica,fornecedor:e.fornecedor,recebida_em:e.recebida_em})))); },
    levarParte(ids){ return tryP(()=>{ let n=0; encomendas.forEach(e=>e.itens.forEach(i=>{ if(ids.includes(i.id)&&!i.transferido&&i.recebido>0&&i.para_clinica&&i.para_clinica!==e.clinica){
        if(!pode(e.clinica)) throw new Error('Sem permissão para a clínica '+e.clinica+'.');
        const a=stk(i.produto_id,e.clinica), b=stk(i.produto_id,i.para_clinica), g=uid(), t=now();
        if(a.quantidade<i.recebido) throw new Error('Stock insuficiente em '+e.clinica+'.');
        movs.push({id:uid(),grupo:g,produto_id:i.produto_id,clinica:e.clinica,tipo:'transferencia',quantidade:i.recebido,nota:'Transferência → '+i.para_clinica,perfil:me.nome,origem:'transferencia',anulado:false,criado_em:t});
        movs.push({id:uid(),grupo:g,produto_id:i.produto_id,clinica:i.para_clinica,tipo:'transferencia',quantidade:i.recebido,nota:'Transferência ← '+e.clinica,perfil:me.nome,origem:'transferencia',anulado:false,criado_em:t});
        a.quantidade-=i.recebido; b.quantidade+=i.recebido; i.transferido=true; n++; } }));
      if(!n) throw new Error('Nada para levar (já foi levado?).'); return uid(); }); },
    cotacoes(c){ return wait(cotacoes.filter(x=>x.clinica===c&&x.estado==='aberta')); },
    criarCotacao(c,fs,itens){ if(!pode(c)) return fail('Esta conta não tem permissão para isto.'); const id=uid();
      cotacoes.push({id,clinica:c,estado:'aberta',fornecedores:fs.slice(),criado_em:now(),itens:itens.map(i=>({id:uid(),cotacao_id:id,produto_id:i.produto_id,quantidade:i.quantidade,partes:i.partes||null,precos:[]}))}); return wait(id); },
    guardarPrecos(f,linhas){ linhas.forEach(l=>{ const it=cotacoes.flatMap(c=>c.itens).find(i=>i.id===l.item_id); if(!it) return;
      it.precos=it.precos.filter(p=>p.fornecedor!==f); if(l.preco!=null) it.precos.push({item_id:it.id,fornecedor:f,preco:l.preco}); }); return wait(true); },
    juntarFornecedorCot(id,l){ const c=cotacoes.find(x=>x.id===id); if(c) c.fornecedores=l.slice(); return wait(true); },
    fecharCotacao(id,e){ const c=cotacoes.find(x=>x.id===id); if(c) c.estado=e; return wait(true); },
    receberEncomenda(id,itens){ return tryP(()=>{ const e=encomendas.find(x=>x.id===id), g=uid();
      itens.forEach(x=>{ const it=e.itens.find(i=>i.id===x.item_id); if(it&&x.recebido>0){ mover({produto_id:it.produto_id,clinica:e.clinica,tipo:'entrada',qtd:x.recebido,preco:x.preco,fornecedor:e.fornecedor,lote:x.lote,validade:x.validade,nota:'Encomenda',origem:'encomenda',grupo:g}); it.recebido+=x.recebido; } });
      e.estado='recebida'; e.recebida_em=now(); return g; }); },
    cancelarEncomenda(id){ const e=encomendas.find(x=>x.id===id); if(e) e.estado='cancelada'; return wait(true); },
    desejos(){ return wait(desejos.filter(d=>!d.feito)); },
    addDesejo(d){ desejos.push({id:uid(),feito:false,...d}); return wait(true); },
    updDesejo(id,f){ Object.assign(desejos.find(d=>d.id===id)||{},f); return wait(true); },
    delDesejo(id){ const i=desejos.findIndex(d=>d.id===id); if(i>=0) desejos.splice(i,1); return wait(true); },
    fornecedores(){ return wait(fornecedores.slice().sort((a,b)=>a.nome.localeCompare(b.nome,'pt'))); },
    guardarFornecedor(f){ if(f.id) Object.assign(fornecedores.find(x=>x.id===f.id),f); else fornecedores.push({id:uid(),prazo_dias:7,...f}); return wait(true); },
    guardarStock(id,f){ const s=stock.find(x=>x.id===id); if(!s) return fail('Linha de stock não encontrada'); if(!pode(s.clinica)) return fail('Esta conta não tem permissão para isto.'); Object.assign(s,f); return wait(true); },
    criarProduto(p,clinicas,cod){ const d={id:uid(),alcunha:null,foto_url:null,codigo_barras:null,...p,codigo:cod,ativo:true}; produtos.push(d); clinicas.forEach(c=>stk(d.id,c)); return wait(d); },
    editarProduto(id,f){ const p=produtos.find(x=>x.id===id);
      if((('ativo' in f)&&f.ativo!==p.ativo || ('nome' in f)&&f.nome!==p.nome) && me.papel!=='admin') return fail('Só o Administrador pode mudar o nome ou desativar um produto.');
      Object.assign(p,f); return wait(true); },
    async enviarFoto(nome,blob){ return await new Promise(ok=>{ const r=new FileReader(); r.onload=()=>ok(r.result); r.readAsDataURL(blob); }); },
    apagarFoto(){ return wait(true); },
    valorizacao(){ const r={}; vstock(null).forEach(s=>{ r[s.clinica]=r[s.clinica]||{clinica:s.clinica,valor:0,produtos_sem_preco:0};
      if(s.ultimo_preco!=null) r[s.clinica].valor+=s.ultimo_preco*s.quantidade; else if(s.quantidade>0) r[s.clinica].produtos_sem_preco++; });
      return wait(Object.values(r).map(x=>({...x,valor:+x.valor.toFixed(2)}))); },
    async lerFatura(){ await new Promise(r=>setTimeout(r,1200));
      // Fatura de exemplo da Dentalexpress: 10 linhas, 8 reconhecidas (o gelo vem em caixa de 24) pela referência, 2 por associar
      return [{referencia:'GEL-24',descricao:'BOLSA GELO INSTANTANEO CX 24 UN',quantidade:1,preco_unitario:24},
              {referencia:'BB-500',descricao:'BABETE PLASTIFICADO AZUL 500UN',quantidade:4,preco_unitario:11.9},
              {referencia:'CMP-A2',descricao:'COMPOSITO NANOHIBRIDO A2 4G',quantidade:6,preco_unitario:24.5},
              {referencia:'ADU-5',descricao:'ADESIVO UNIVERSAL 5ML',quantidade:2,preco_unitario:58},
              {referencia:'SUG-100',descricao:'SUGADOR DESCARTAVEL AZUL 100UN',quantidade:10,preco_unitario:2.35},
              {referencia:'PP-200',descricao:'PASTA PROFILAXIA MENTA 200G',quantidade:3,preco_unitario:9.8},
              {referencia:'HIP-500',descricao:'HIPOCLORITO SODIO 5,25% 500ML',quantidade:4,preco_unitario:6.4},
              {referencia:'CP-100',descricao:'COPO PLASTICO 180ML 100UN',quantidade:12,preco_unitario:1.95},
              {referencia:'ESP-04',descricao:'ESPELHO INTRAORAL Nº4',quantidade:12,preco_unitario:1.8},
              {referencia:'FD-30',descricao:'FIO DENTAL CERA 30M',quantidade:20,preco_unitario:0.9}]; }
  };
};
