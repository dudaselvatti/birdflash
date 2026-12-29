// =========================================================
// BIRDFLASH · 31.12 · A NOSSA VIRADA
// Cada uma no seu barquinho, vendo os fogos. A Júlia toca no céu e um fogo sobe.
// Os dez primeiros têm desenho e frase, e cada um aproxima os barquinhos.
// Depois vem a contagem, a virada e a cartinha (que fica no index.html).
// Antes da data em data-abre (no index.html), só aparece um presente fechado com
// contagem regressiva. Na hora certa ele se abre sozinho.
// Os textos ficam em FOGOS, FALAS e PRESENTE. Os pincéis vêm do jardim.js.
// =========================================================
(() => {
    const FALAS = {
        inicio: 'último dia do ano. já que eu não tô aí, a gente vê os fogos daqui. são dez, um pra cada coisa nossa. toca no céu, que eu acendo.',
        contagem: 'tá quase. vem cá pertinho e conta comigo.',
        virou: 'feliz ano novo, meu amor.',
        olhando: 'todo mundo olhando pro céu. e eu aqui, olhando pra ti.',
        livre: 'agora o céu é teu. pode soltar quantos fogos tu quiser.'
    };
    // a primeira aparece sozinha; as outras, a cada sacudida
    const PRESENTE = [
        'tem um presente aqui pra ti. ele só abre no dia 31, mas eu não aguentei esperar pra te mandar.',
        'ei, sem sacudir. é frágil.',
        'eu vi, tá? tira a mãozinha.',
        'não adianta fazer essa carinha. (adianta um pouco.)',
        'só te conto uma coisa: eu fiz pensando em ti o tempo inteiro.',
        'eu tô mais ansiosa que tu, eu te juro.'
    ];
    // [desenho, frase]
    const FOGOS = [
        ['coracao', 'esse é o nosso. 2026 foi o ano em que tu virou minha namorada, e eu ainda não superei.'],
        ['raio', 'um dia tu disse que eu era o kid flash e tu era o dick grayson. talvez tu nem lembre, mas eu nunca esqueci.'],
        ['nightwing', 'e esse é o meu dick grayson. o kid flash pode correr o mundo inteiro, mas é do teu lado que ele quer parar.'],
        ['plantinha', 'a plantinha do wall-e. ele atravessou o espaço por causa de quem amava. eu entendo ele demais.'],
        ['arco', 'esse é de jogos vorazes. se sorteassem o teu nome, eu me voluntariava antes de terminarem de ler.'],
        ['cruz', 'a cruz da buffy, pra nenhum vampiro chegar perto de ti em 2027. só eu posso morder.'],
        ['dino', 'um dinossauro, porque eu amo quando tu me conta as coisas que tu ama. pode falar deles o ano inteiro.'],
        ['banana', 'sim, é uma banana. eu detesto banana. só por ti eu acenderia uma no céu.'],
        ['tulipa', 'mais uma flor pra tua conta. em 2027 não vai faltar nenhuma.'],
        ['casa', 'e essa é a nossa casa. tem lego na estante, flor na mesa e o ar-condicionado já vem instalado.']
    ];

    // cada letra é uma cor de CORES; cada ponto vira uma faísca
    const CORES = { r: '#ff5f7e', p: '#ffa9c4', y: '#ffd95a', b: '#4cc3ff', g: '#7be08a', w: '#fff6e0', o: '#ff9d4a', l: '#c39bff' };
    const DESENHOS = {
        coracao: ['..rrr...rrr..', '.rpprr.rrrrr.', 'rpprrrrrrrrrr', 'rprrrrrrrrrrr', 'rrrrrrrrrrrrr', '.rrrrrrrrrrr.', '..rrrrrrrrr..', '...rrrrrrr...', '....rrrrr....', '.....rrr.....', '......r......'],
        raio: ['.....yyyy', '....yyyy.', '...yyyy..', '..yyyy...', '.yyyyyyyy', 'yyyyyyyy.', '....yyy..', '...yyy...', '..yyy....', '..yy.....', '.yy......', '.y.......'],
        nightwing: ['b.................b', 'bb...............bb', 'bbb......b......bbb', '.bbbb...bbb...bbbb.', '..bbbbbbbbbbbbbbb..', '...bbbbbbbbbbbbb...', '.....bbbbbbbbb.....', '.......bbbbb.......', '........bbb........', '.........b.........'],
        tulipa: ['.p...r...p.', '.pp.rrr.pp.', '.pprrrrrpp.', '.pprrrrrpp.', '.pprrrrrpp.', '..prrrrrp..', '...prrrp...', '.....g.....', 'g....g....g', 'gg...g...gg', '.gg..g..gg.', '..gg.g.gg..', '...ggggg...', '.....g.....'],
        casa: ['......r......', '.....rrr.....', '....rrrrr....', '...rrrrrrr...', '..rrrrrrrrr..', '.rrrrrrrrrrr.', '..w.......w..', '..w.yy.oo.w..', '..w.yy.oo.w..', '..w....oo.w..', '..wwwwwwwww..'],
        plantinha: ['....g...gg.', '.gg.g..ggg.', '.gggg.ggg..', '..gggggg...', '....gg.....', '....gg.....', '...ooo.....', '...ooo.....', '...ooo.....', '...oooooo..', '...ooooooo.', '...wwwwwww.'],
        arco: ['..oo........', '..woo.......', '..w.oo......', '..w..oo.....', '..w...o..y..', '..w...oo.yy.', 'wwwwwwwwwyyy', '..w...oo.yy.', '..w...o..y..', '..w..oo.....', '..w.oo......', '..woo.......', '..oo........'],
        cruz: ['....w....', '...www...', '....w....', '....w....', '.w..w..w.', 'wwwwwwwww', '.w..w..w.', '....w....', '....w....', '....w....', '....w....', '....w....', '...www...', '....w....'],
        dino: ['.........gggggg.', '.........gwggggg', '.........ggggggg', '.........gggg...', 'g.......ggggggg.', 'g......ggggg....', 'gg....ggggggg...', 'ggg.ggggggg.g...', '.ggggggggg......', '..gggggggg......', '...gggggg.......', '....gg.gg.......', '....g...g.......', '....gg..gg......'],
        banana: ['.........o..', '........oy..', '........yy..', '........yyy.', '.......yyyy.', '.......yyyy.', '......yyyyy.', '.....yyyyyy.', '...yyyyyyy..', 'oyyyyyyyy...', 'oyyyyyyy....', '..yyyyy.....'],
        morcego: ['.......y.y.......', '...yy..yyy..yy...', '.yyy...yyy...yyy.', 'yyyyy.yyyyy.yyyyy', 'yyyyyyyyyyyyyyyyy', 'yyyyyyyyyyyyyyyyy', '.yy.yyyyyyyyy.yy.', '.....yy.y.yy.....', '........y........']
    };
    const LETRAS = {
        0: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'], 1: ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
        2: ['.###.', '#...#', '....#', '..##.', '.#...', '#....', '#####'], 3: ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
        4: ['#..#.', '#..#.', '#..#.', '#####', '...#.', '...#.', '...#.'], 5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
        6: ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'], 7: ['#####', '....#', '...#.', '...#.', '..#..', '..#..', '..#..'],
        8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'], 9: ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
        e: ['.....', '.....', '.###.', '#...#', '#####', '#....', '.###.'], u: ['.....', '.....', '#...#', '#...#', '#...#', '#...#', '.####'],
        t: ['.#...', '.#...', '####.', '.#...', '.#...', '.#...', '..##.'], a: ['.....', '.....', '.###.', '....#', '.####', '#...#', '.####'],
        m: ['.....', '.....', '####.', '#.#.#', '#.#.#', '#.#.#', '#.#.#'], o: ['.....', '.....', '.###.', '#...#', '#...#', '#...#', '.###.'],
        ' ': ['...', '...', '...', '...', '...', '...', '...']
    };
    const escrever = (texto, cor) => LETRAS.o.map((_, y) => [...texto].map(l => LETRAS[l][y].replaceAll('#', cor)).join('.'));

    function iniciar() {
        const px = window.birdflashPixel;
        const root = document.getElementById('virada-3112');
        if (!px || !root) return;
        const presente = document.getElementById('virada-presente-3112');
        const show = document.getElementById('virada-show-3112');
        const falta = () => Date.parse(root.dataset.abre) - Date.now();
        let relogio = 0;
        let aberto = false;
        const abrir = () => {
            if (aberto) return;
            aberto = true;
            clearInterval(relogio);
            presente.hidden = true;
            show.hidden = false;
            iniciarShow(px, root);
        };
        if (falta() <= 0) {
            abrir();
            return;
        }
        const conta = document.getElementById('virada-conta-3112');
        const contar = () => {
            const s = Math.ceil(falta() / 1000);
            if (s <= 0) {
                abrir();
                return;
            }
            const dois = n => String(n).padStart(2, '0');
            const dias = Math.floor(s / 86400);
            conta.textContent = `${dias ? `${dias}d ` : ''}${dois(Math.floor(s / 3600) % 24)}h ${dois(Math.floor(s / 60) % 60)}m ${dois(s % 60)}s`;
        };
        contar();
        relogio = setInterval(contar, 1000);
        // o iPhone pausa o relógio com a tela apagada
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && !aberto) contar();
        });
        root.addEventListener('virada:abrir', abrir); // usado só na prévia
        iniciarPresente(px);
    }

    // ---------- o presente fechado ----------
    function iniciarPresente({ calmo, R, folha, sprite, por, sorte, criarFala, animar }) {
        const tela = document.getElementById('virada-caixa-3112');
        const c = tela.getContext('2d');
        const W = tela.width;
        const H = tela.height;
        const MAR = 84;
        const { dizer } = criarFala(document.getElementById('virada-espera-3112'), document.getElementById('virada-esperaleitor-3112'));
        const fundo = folha(W, H, f => {
            ['#120f30', '#17133b', '#1e1847', '#281e54', '#352561', '#452e6d'].forEach((cor, i) => R(f, 0, i * 14, W, 14, cor));
            for (let i = 0; i < 38; i += 1) R(f, sorte(i) * W, sorte(i + 60) * 66, 1, 1, i % 4 ? '#8d84c4' : '#fff6e0');
            for (let x = 0; x < W; x += 1) {
                const a = Math.round(7 + Math.sin(x / 21 + 1) * 4 + Math.sin(x / 8));
                R(f, x, MAR - a, 1, a, '#1d1439');
            }
            R(f, 0, MAR, W, H - MAR, '#171238');
        });
        const caixa = sprite(34, 36, f => {
            // laço
            [[8, 0, 7, 3], [6, 2, 4, 5], [9, 6, 6, 2], [19, 0, 7, 3], [24, 2, 4, 5], [19, 6, 6, 2]].forEach(([x, y, w, h]) => R(f, x, y, w, h, '#ffd95a'));
            R(f, 14, 3, 6, 6, '#f0b83a');
            R(f, 0, 9, 34, 8, '#ff7a94');
            R(f, 2, 17, 30, 19, '#e5506b');
            R(f, 2, 17, 30, 2, '#b5304e');
            R(f, 28, 19, 4, 17, '#cb3f5b');
            R(f, 14, 9, 6, 27, '#ffd95a');
            R(f, 18, 9, 2, 27, '#f0b83a');
            R(f, 2, 10, 9, 1, '#ffb3c4');
        });
        const barco = sprite(54, 14, f => {
            [54, 54, 52, 52, 50, 50, 48, 46, 44, 40].forEach((w, y) => R(f, 27 - w / 2, y, w, 1, y < 2 ? '#d99a62' : y === 5 || y === 6 ? '#4cc3ff' : '#a5653f'));
        });
        let t = 0;
        let treme = 0;
        let vez = 0;
        let brilhos = [];
        document.getElementById('virada-sacudir-3112').addEventListener('click', () => {
            treme = .7;
            vez = vez % (PRESENTE.length - 1) + 1;
            dizer(PRESENTE[vez]);
            for (let i = 0; i < 9; i += 1) brilhos.push({ x: 64 + Math.random() * 28, v: (Math.random() - .5) * 34, t: 0, cor: ['#ffd95a', '#ffa9c4', '#4cc3ff', '#fff6e0'][i % 4] });
        });
        dizer(PRESENTE[0]);
        animar(tela, dt => {
            if (!calmo) t += dt;
            treme = Math.max(0, treme - dt);
            c.drawImage(fundo, 0, 0);
            for (let i = 0; i < 18; i += 1) R(c, sorte(i + 500) * W + Math.sin(t * .7 + i) * 4, MAR + 4 + sorte(i + 400) * 30, 3 + i % 4, 1, i % 3 ? '#4b3d80' : '#7a69b4');
            const y = 87 + (calmo ? 0 : Math.round(Math.sin(t * 1.5)));
            const x = calmo || !treme ? 0 : Math.round(Math.sin(t * 38) * 2);
            por(c, caixa, 61 + x, y - 34);
            por(c, barco, 51, y);
            R(c, 52, y + 11, 52, 1, '#8f7fcb');
            // uma faísca escapa de vez em quando
            if (!calmo && Math.random() < dt * 1.4) brilhos.push({ x: 64 + Math.random() * 28, v: (Math.random() - .5) * 12, t: 0, cor: '#ffd95a' });
            brilhos = brilhos.filter(b => (b.t += dt) < 1.1);
            brilhos.forEach(b => R(c, b.x + b.v * b.t, y - 28 - b.t * 34 + b.t * b.t * 16, b.t < .6 ? 2 : 1, b.t < .6 ? 2 : 1, b.cor));
        });
    }

    // ---------- a queima de fogos ----------
    function iniciarShow(px, root) {
        const { INK, JULIA, DUDA, CORACAO, calmo, R, bola, mapa, folha, sprite, por, misturar, sorte, suave, boneca, criarFala, animar, rolar } = px;
        const el = nome => document.getElementById(`virada-${nome}-3112`);
        const tela = el('tela');
        const carta = el('carta');
        const musica = el('musica');
        const ler = el('ler');
        const denovo = el('denovo');
        const som = el('som');
        const estrelas = [...el('estrelas').children];
        const { dizer, ...fala } = (() => {
            const f = criarFala(el('fala'), el('leitor'));
            return { dizer: f.dizer, digitando: () => f.digitando };
        })();

        const W = tela.width;
        const H = tela.height;
        const MAR = 126; // onde o céu encontra a água
        const ctx = tela.getContext('2d');
        const ceu = folha(W, MAR, () => {});
        const cc = ceu.getContext('2d');

        // ---------- cenário ----------
        const NOITE = ['#120f30', '#17133b', '#1e1847', '#281e54', '#352561', '#452e6d', '#583a78'];
        const fundo = folha(W, MAR, c => {
            const passo = Math.ceil(MAR / NOITE.length);
            NOITE.forEach((cor, i) => R(c, 0, i * passo, W, passo + 1, cor));
            NOITE.slice(1).forEach((cor, i) => {
                for (let x = i % 2; x < W; x += 2) R(c, x, (i + 1) * passo - 1, 1, 1, cor);
            });
            for (let i = 0; i < 46; i += 1) R(c, sorte(i) * W, sorte(i + 60) * 92, 1, 1, i % 4 ? '#8d84c4' : '#fff6e0');
        });
        const morros = folha(W, 24, c => {
            for (let x = 0; x < W; x += 1) {
                const a = Math.round(12 + Math.sin(x / 21 + 1) * 6 + Math.sin(x / 8) * 1.5);
                const b = Math.round(6 + Math.sin(x / 29 + 4) * 3 + Math.sin(x / 6) * 1);
                R(c, x, 24 - a, 1, a, '#2a1d4c');
                R(c, x, 24 - b, 1, b, '#1d1439');
            }
            // luzinhas das casas
            for (let i = 0; i < 34; i += 1) R(c, sorte(i + 200) * W, 18 + sorte(i + 300) * 5, 1, 1, i % 3 ? '#ffd27a' : '#ff9d6b');
        });

        // ---------- as duas, de branco ----------
        const branca = { roupa: '#fbf7ff', roupaEscura: '#cfc4e4' };
        const ju = { ...JULIA, ...branca };
        const du = { ...DUDA, ...branca };
        const costas = p => sprite(38, 60, c => {
            const faixa = (y, w, cor, h = 1) => R(c, 19 - w / 2, y, w, h, cor);
            faixa(30, 20, p.roupa, 16);
            [8, 27].forEach(x => {
                R(c, x, 31, 3, 9, p.roupa);
                R(c, x, 40, 3, 3, p.pele);
            });
            [14, 20, 24, 26, 28, 30, 32, 32].forEach((w, y) => faixa(y, w, p.cabelo));
            faixa(8, 34, p.cabelo, p.fim - 10);
            faixa(p.fim - 2, 32, p.cabelo);
            faixa(p.fim - 1, 28, p.cabelo);
            // fios e brilho
            [6, 12, 18, 25, 31].forEach((x, i) => R(c, x, 17 + i % 2 * 3, 1, p.fim - 21 - i % 2 * 3, p.escuro));
            faixa(0, 2, p.escuro, 8);
            faixa(8, 22, p.brilho);
            [6, 28].forEach(x => R(c, x, 9, 4, 1, p.brilho));
        });
        const contorno = s => cor => folha(s.width, s.height, c => {
            c.drawImage(s, 0, 0);
            c.globalCompositeOperation = 'source-in';
            R(c, 0, 0, s.width, s.height, cor);
        });
        const gente = p => {
            const s = { costas: costas(p), frente: boneca(p, true), olhando: boneca(p, false) };
            s.luz = contorno(s.costas);
            s.luzes = {};
            return s;
        };
        const JU = gente(ju);
        const DU = gente(du);
        const barco = cor => sprite(46, 16, c => {
            [46, 46, 44, 44, 42, 42, 40, 38, 36, 34, 32, 28].forEach((w, y) => R(c, 23 - w / 2, y, w, 1, y < 2 ? '#d99a62' : y === 5 || y === 6 ? cor : '#a5653f'));
            for (let x = 6; x < 42; x += 7) R(c, x, 2, 1, 8, '#87502f');
            R(c, 5, 1, 36, 1, '#f0bb82');
        });
        const coracao = sprite(13, 11, c => DESENHOS.coracao.forEach((linha, y) => [...linha].forEach((l, x) => {
            if (l !== '.') R(c, x, y, 1, 1, CORES[l]);
        })));
        const barcos = { duda: barco('#e5506b'), julia: barco('#4cc3ff') };

        // ---------- fogos ----------
        let fogos = [];
        let coracoes = [];
        let clarao = null;
        function pontosDe(linhas, esp) {
            const pontos = [];
            linhas.forEach((linha, j) => [...linha].forEach((l, i) => {
                if (CORES[l]) pontos.push({ dx: (i - (linha.length - 1) / 2) * esp, dy: (j - (linhas.length - 1) / 2) * esp, cor: CORES[l], fim: Math.random() });
            }));
            return pontos;
        }
        const PALETA = Object.values(CORES);
        const umDe = lista => lista[Math.floor(Math.random() * lista.length)];
        function redondo(grande) {
            const cor = umDe(PALETA);
            const outra = umDe(PALETA);
            const raio = (grande ? 25 : 17) + Math.random() * 8;
            const pontos = [];
            [[1, 26], [.74, 19], [.46, 12], [.2, 6]].forEach(([r, n], a) => {
                for (let i = 0; i < n; i += 1) {
                    const g = (i + a * .5) / n * Math.PI * 2;
                    const d = raio * r * (.92 + Math.random() * .16);
                    pontos.push({ dx: Math.cos(g) * d, dy: Math.sin(g) * d, cor: a === 1 ? outra : cor, fim: Math.random() });
                }
            });
            return { pontos, dura: .8, cai: 9, rastro: true, cheio: true };
        }
        function chorao() {
            const pontos = [];
            for (let i = 0; i < 38; i += 1) {
                const g = i / 38 * Math.PI * 2;
                const d = 14 + Math.random() * 15;
                pontos.push({ dx: Math.cos(g) * d, dy: Math.sin(g) * d * .8, cor: i % 3 ? '#ffd95a' : '#fff6e0', fim: Math.random() });
            }
            return { pontos, dura: 1.3, cai: 22, rastro: true, cheio: true };
        }
        const forma = (linhas, esp, dura) => ({ pontos: pontosDe(linhas, esp), dura, cai: 5, tam: esp - 1, forma: true });
        // espera negativa = ainda subindo
        function soltar(x, y, tipo, sobe = .75) {
            const meia = tipo.forma ? Math.max(...tipo.pontos.map(p => Math.abs(p.dx))) + 3 : 14;
            const alta = tipo.forma ? Math.max(...tipo.pontos.map(p => Math.abs(p.dy))) + 3 : 14;
            const f = {
                ...tipo,
                x: Math.round(Math.max(meia, Math.min(W - meia, x))),
                y: Math.round(Math.max(alta, Math.min(MAR - 14 - (tipo.forma ? alta - 6 : 0), y))),
                sobe,
                t: calmo ? 0 : -sobe,
                cor: tipo.pontos[0].cor
            };
            f.deX = f.x + (Math.random() - .5) * 24;
            fogos.push(f);
            if (fogos.length > 16) fogos.splice(fogos.findIndex(g => !g.forma), 1);
        }
        // no show do final, as referências voltam misturadas, menorzinhas
        const NOMES = Object.keys(DESENHOS);
        const surpresa = esp => forma(DESENHOS[umDe(NOMES)], esp, 1.6);
        function desenharFogo(c, f) {
            if (f.t < 0) {
                const p = 1 - f.t / -f.sobe;
                for (let k = 0; k < 5; k += 1) {
                    const q = Math.max(0, p - k * .05);
                    const s = 1 - (1 - q) * (1 - q);
                    R(c, f.deX + (f.x - f.deX) * s, MAR + (f.y - MAR) * s, 1, 2, ['#fff', '#ffe9a8', '#ffb45e', '#b8643f', '#6b3a4a'][k]);
                }
                return;
            }
            const abre = q => 1 - Math.pow(1 - Math.min(1, Math.max(0, q / .55)), 3);
            const p = calmo ? 1 : abre(f.t);
            const antes = calmo ? 1 : abre(f.t - .1);
            const depois = Math.max(0, f.t - f.dura * .6);
            const cai = calmo ? 0 : f.cai * depois * depois;
            const tam = f.tam || 1;
            const meio = Math.floor(tam / 2);
            if (!calmo && f.t < .12) bola(c, f.x, f.y, 3, '#fff6e0');
            f.pontos.forEach(pt => {
                const resta = f.dura + pt.fim * .8 - f.t;
                if (resta <= 0) return;
                const cor = resta < .22 ? misturar(pt.cor, '#1e1847', .62) : resta < .45 ? misturar(pt.cor, '#1e1847', .32) : pt.cor;
                const y = f.y + pt.dy * p + cai;
                if (f.rastro && !calmo) {
                    const atras = f.cai * Math.max(0, depois - .16) ** 2;
                    const qy = p < 1 ? f.y + pt.dy * antes : f.y + pt.dy * .9 + atras;
                    R(c, f.x + pt.dx * (p < 1 ? antes : .92), qy, 1, 1, misturar(cor, '#1e1847', .5));
                }
                // as faíscas nascem gordinhas e vão afinando
                const lado = f.cheio && resta > .6 ? 2 : tam;
                R(c, f.x + pt.dx * p - meio, y - meio, lado, lado, cor);
            });
        }

        // ---------- som (só se ela ligar) ----------
        let audio = null;
        let comSom = false;
        function estouro(forte) {
            if (!comSom || !audio || audio.state !== 'running') return;
            const agora = audio.currentTime;
            const n = Math.floor(audio.sampleRate * .7);
            const ruido = audio.createBuffer(1, n, audio.sampleRate);
            const d = ruido.getChannelData(0);
            for (let i = 0; i < n; i += 1) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
            const fonte = audio.createBufferSource();
            const filtro = audio.createBiquadFilter();
            const volume = audio.createGain();
            fonte.buffer = ruido;
            filtro.type = 'lowpass';
            filtro.frequency.setValueAtTime(1500, agora);
            filtro.frequency.exponentialRampToValueAtTime(140, agora + .5);
            volume.gain.value = forte ? .22 : .12;
            fonte.connect(filtro).connect(volume).connect(audio.destination);
            fonte.start();
        }
        som.addEventListener('click', () => {
            const Audio = window.AudioContext || window.webkitAudioContext;
            if (!Audio) return;
            audio ||= new Audio();
            comSom = !comSom;
            if (comSom) audio.resume();
            else audio.suspend();
            som.setAttribute('aria-pressed', String(comSom));
            som.textContent = comSom ? 'desligar o som dos fogos' : 'ligar o som dos fogos';
        });

        // ---------- a história ----------
        let t = 0;
        let fase = '';
        let relogio = 0; // segundos dentro da fase
        let acesos = 0;
        let pausa = 0; // tempo pra ler a frase antes do próximo desenho
        let feitos = new Set();
        let perto = 0; // 0 = longe, 1 = barquinhos encostados
        let proximo = 0;
        const uma = (nome, quando, fazer) => {
            if (relogio < quando || feitos.has(nome)) return;
            feitos.add(nome);
            fazer();
        };
        function mudar(nova) {
            fase = nova;
            relogio = 0;
            proximo = 0;
            feitos = new Set();
        }
        function comecar() {
            fogos = [];
            coracoes = [];
            acesos = 0;
            pausa = 0;
            perto = 0;
            estrelas.forEach(e => e.classList.remove('is-acesa'));
            ler.hidden = carta.hidden = musica.hidden = denovo.hidden = true;
            mudar('acender');
            dizer(FALAS.inicio);
        }
        function tocar(x, y) {
            if (fase === 'acender' && acesos < FOGOS.length && pausa <= 0) {
                const [nome, frase] = FOGOS[acesos];
                soltar(x, y, forma(DESENHOS[nome], 4, 2.8));
                estrelas[acesos].classList.add('is-acesa');
                acesos += 1;
                pausa = 1.4;
                dizer(frase);
                return;
            }
            soltar(x, y, fase === 'livre' && Math.random() < .5 ? surpresa(4) : Math.random() < .25 ? chorao() : redondo(fase === 'livre'));
        }
        el('ceu').addEventListener('click', e => {
            const r = tela.getBoundingClientRect();
            // pelo teclado não tem posição, então o fogo escolhe um lugar
            const teclado = e.detail === 0;
            tocar(teclado ? 30 + Math.random() * 96 : (e.clientX - r.left) / r.width * W, teclado ? 30 + Math.random() * 50 : (e.clientY - r.top) / r.height * H);
        });
        ler.addEventListener('click', () => rolar(carta));
        denovo.addEventListener('click', () => {
            comecar();
            rolar(root);
        });

        function historia(dt) {
            relogio += dt;
            if (fase === 'acender') {
                if (!fala.digitando()) pausa -= dt;
                if (acesos === FOGOS.length && pausa < -1.4) {
                    mudar('contagem');
                    dizer(FALAS.contagem);
                }
            }
            if (fase === 'contagem') {
                const n = 10 - Math.floor(relogio - 2.4);
                if (n <= 10 && n > 0) {
                    uma(`n${n}`, 0, () => {
                        fogos = fogos.filter(f => !f.numero);
                        soltar(W / 2, 48, { ...forma(escrever(String(n), n % 2 ? 'y' : 'p'), 6, .95), numero: true, cai: 0 }, 0);
                    });
                }
                if (n <= 0) {
                    mudar('virada');
                    dizer(FALAS.virou);
                    soltar(W / 2, 36, forma(escrever('2027', 'y'), 5, 4), 0);
                }
            }
            if (fase === 'virada') {
                proximo -= dt;
                if (proximo <= 0 && relogio < 14.5) {
                    // as laterais e a parte de baixo, pra não tapar o que está escrito
                    soltar(8 + Math.random() * (W - 16), 82 + Math.random() * 26, Math.random() < .3 ? chorao() : redondo(false), .6);
                    proximo = calmo ? 1.6 : .42;
                }
                uma('amo', 5, () => {
                    soltar(W / 2, 40, forma([...escrever('eu te', 'w'), '', ...escrever('  amo  ', 'p')].map(l => l.padEnd(27, '.')), 4, 4), 0);
                });
                uma('olha', 5.6, () => dizer(FALAS.olhando));
                uma('nosso', 10.4, () => soltar(W / 2, 42, forma(DESENHOS.coracao, 6, 3.6), .6));
                uma('fim', 15, () => {
                    ler.hidden = carta.hidden = musica.hidden = denovo.hidden = false;
                    mudar('livre');
                    dizer(FALAS.livre);
                });
            }
            // no fim, uns fogos sobem sozinhos de vez em quando
            if (fase === 'livre' && (proximo -= dt) <= 0) {
                soltar(12 + Math.random() * (W - 24), 28 + Math.random() * 50, Math.random() < .45 ? surpresa(3) : Math.random() < .3 ? chorao() : redondo(true));
                proximo = 2.2;
            }
            const alvo = fase === 'acender' ? acesos / FOGOS.length * .72 : fase === 'contagem' ? .8 : 1;
            perto = calmo ? alvo : perto + (alvo - perto) * Math.min(1, dt * 1.3);
        }

        // ---------- desenho ----------
        function desenhar(dt) {
            if (!calmo) t += dt;
            historia(dt);
            fogos.forEach(f => {
                const antes = f.t;
                f.t += dt;
                if (antes <= 0 && f.t > 0 && !f.ouvido) {
                    f.ouvido = true;
                    clarao = { cor: f.cor, t: .7 };
                    estouro(f.forma);
                }
            });
            fogos = fogos.filter(f => f.t < f.dura + .8);
            if (clarao && (clarao.t -= dt) <= 0) clarao = null;

            cc.drawImage(fundo, 0, 0);
            fogos.filter(f => !f.forma).forEach(f => desenharFogo(cc, f));
            fogos.filter(f => f.forma).forEach(f => desenharFogo(cc, f));
            cc.drawImage(morros, 0, MAR - 24);
            ctx.drawImage(ceu, 0, 0);

            // a água devolve o céu, tremidinho
            R(ctx, 0, MAR, W, H - MAR, '#171238');
            ctx.globalAlpha = .55;
            for (let y = 0; y < H - MAR; y += 1) {
                const treme = Math.round(Math.sin(y * .8 + t * 2.2) * (1 + y / 34));
                ctx.drawImage(ceu, 0, Math.max(0, MAR - 1 - Math.round(y * 1.25)), W, 1, treme - 5, MAR + y, W + 10, 1);
            }
            ctx.globalAlpha = 1;
            for (let i = 0; i < 26; i += 1) {
                const y = MAR + 5 + sorte(i + 400) * (H - MAR - 8);
                const w = 3 + Math.round((y - MAR) / 14);
                const x = (sorte(i + 500) * (W + 20) + Math.sin(t * .7 + i) * 4) - 10;
                R(ctx, x, y, w, 1, i % 3 ? '#4b3d80' : '#7a69b4');
            }

            // os barquinhos
            const p = suave(Math.min(1, perto));
            const juntas = fase === 'livre' || (fase === 'virada' && relogio > 1.6);
            const xd = Math.round(1 + 31 * p);
            const xj = W - 47 - Math.round(31 * p);
            const yd = 186 + (calmo ? 0 : Math.round(Math.sin(t * 1.5)));
            const yj = 186 + (calmo ? 0 : Math.round(Math.sin(t * 1.5 + (juntas ? 0 : 1.7))));
            const viradaD = fase === 'livre' || (fase === 'virada' && relogio > 5.6);
            const viradaJ = fase === 'livre' || (fase === 'virada' && relogio > 8.4);
            const pessoa = (g, x, y, frente) => {
                const s = !frente ? g.costas : fase === 'virada' && relogio < 9 ? g.olhando : g.frente;
                const px0 = x + 4;
                const py = y - 42;
                if (clarao && !frente) {
                    g.luzes[clarao.cor] ||= g.luz(clarao.cor);
                    por(ctx, g.luzes[clarao.cor], px0, py - 1);
                }
                ctx.drawImage(s, 0, 0, s.width, 48, px0 - 1, py - 1, s.width, 48);
            };
            pessoa(DU, xd, yd, viradaD);
            pessoa(JU, xj, yj, viradaJ);
            [[barcos.duda, xd, yd], [barcos.julia, xj, yj]].forEach(([b, x, y]) => {
                por(ctx, b, x, y);
                R(ctx, x + 4, y + 12, 38, 1, '#8f7fcb');
                R(ctx, x - 1, y + 14, 48, 1, '#4b3d80');
            });

            // um coração aceso entre as duas, batendo devagar
            if (juntas) {
                const nasce = fase === 'livre' || calmo ? 1 : Math.min(1, (relogio - 1.6) / .5);
                const bate = !calmo && t % 1.2 < .18 ? 1 : 0;
                const w = Math.round(coracao.width * nasce) + bate * 2;
                const h = Math.round(coracao.height * nasce) + bate * 2;
                if (w > 2) ctx.drawImage(coracao, 78 - Math.floor(w / 2), 134 - Math.floor(h / 2), w, h);
            }

            // coraçõezinhos depois da virada
            if (viradaJ && !calmo && Math.random() < dt * 1.3) coracoes.push({ x: 66 + Math.random() * 18, t: 0, cor: umDe(['#ff5f7e', '#ffa9c4']) });
            coracoes = coracoes.filter(c => (c.t += dt) < 2);
            coracoes.forEach(c => mapa(ctx, CORACAO, c.x + Math.sin(c.t * 4) * 2, 122 - c.t * 14, c.cor));
        }

        comecar();
        animar(tela, desenhar, 30);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
    else iniciar();
})();
