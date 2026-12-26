// =========================================================
// BIRDFLASH · O JARDIM DA JÚLIA
// Tudo em pixel art, desenhado no canvas.
//   1. jardim (página inicial): a julinha anda até um dos três caminhos
//   2. campo: ela passeia e as tulipas brotam pelo caminho; as que têm
//      envelope guardam uma frase, e a cartinha vem no fim
//   3. convite: a entry de 26.12, que leva até o jardim
// A floricultura e o canteiro ainda vão abrir: as falas deles estão em FALAS.
// O progresso fica salvo no aparelho (SAVE).
// =========================================================
(() => {
    const SAVE = 'birdflash_jardim';
    const INK = '#1d1430';
    const POR_PASSEIO = 7; // recadinhos escondidos em cada passeio
    const PRO_BUQUE = 4; // quantos ela abre até o buquê aparecer

    const FALAS = {
        jardim: 'oi, julinha. esse jardim é teu. por onde tu quer ir?',
        jardimVolta: 'teu jardim tá te esperando. por onde tu quer ir hoje?',
        indo: 'bora pro campo.',
        floricultura: 'a florista ainda tá arrumando os baldes de flor. volta daqui a pouquinho.',
        canteiro: 'a terra já tá prontinha. logo começa a nascer uma flor por dia aqui.',
        inicio: 'tu me contou que nunca ganhou uma flor. então passa o dedo pelo campo e vai andando, que eu planto por onde tu passar.',
        primeira: 'olha. a tua primeira flor. e a segunda. e a terceira. eu não consegui parar numa só.',
        dica: 'as que têm cartinha guardam um recadinho meu. abre as que tu quiser.',
        voltou: 'que bom que tu voltou. passeia de novo, que ainda tem recadinho escondido.',
        voltouTudo: 'tu já achou todos os recadinhos. mas as flores continuam nascendo pra ti.',
        panorama: 'tu nunca tinha ganhado uma flor. agora tu tem um campo inteiro.',
        buque: 'e eu vim te entregar mais umas, porque uma só nunca ia ser suficiente.',
        fim: 'todas essas flores são tuas. e ainda tem recadinho escondido pra quando tu quiser voltar.',
        fimTudo: 'todas essas flores são tuas. e os recadinhos ficam guardados aqui embaixo.'
    };

    // [nome da tulipa, formato, cor, desenho, segunda cor, frase]
    const TULIPAS = [
        ['synaeda blue', 'classica', '#a8327e', 'borda', '#f7dcef', 'em 6.741 simulações diferentes, eu ainda encontraria 6.741 motivos pra me apaixonar por ti.'],
        ['super dark', 'classica', '#5a2140', 'lisa', '', 'tu nunca precisa acender o bat-sinal sozinha. sempre pode me chamar, minha nightwing.'],
        ['world legend', 'fechada', '#ff8f6b', 'degrade', '#ffc48a', 'de todas as coisas que a engenharia me permite construir, a minha favorita sempre vai ser uma vida contigo.'],
        ['special rider', 'classica', '#a04bb0', 'lisa', '', 'tu é a minha bissexual favorita no mundo todinho, e eu espero ter o privilégio de ser a tua lésbica pelo resto da vida.'],
        ['unique de france', 'classica', '#d3233f', 'lisa', '', 'mesmo quando as coisas não estiverem five by five, meu amor por ti continua estando.'],
        ['sugar love', 'fechada', '#f7a8b4', 'lisa', '', 'tu pode me perguntar mil vezes se tá tudo bem entre a gente. vou te responder com o mesmo carinho da primeira vez.'],
        ['synaeda orange', 'pontuda', '#ff7424', 'borda', '#ffc23d', 'de todos os ships sáficos com finais questionáveis que tu poderia amar, ainda bem que o nosso é a gente que escreve.'],
        ['switch', 'classica', '#ffd873', 'borda', '#f78f7d', 'eu amo tanto te ouvir falar sobre as tuas coisinhas que, se depender de mim, ainda vou me tornar especialista em todos os teus hiperfocos.'],
        ['washington', 'pontuda', '#ffd02e', 'chama', '#d8402f', 'assim como o wall-e guardava seus pequenos tesouros, eu guardo cada pedacinho teu que tu me permite conhecer.'],
        ['strong gold', 'fechada', '#ffcf24', 'lisa', '', 'eu quero ser a engenheira da tua vida. quero montar teus móveis, consertar tuas coisinhas, fazer projetos mirabolantes pra ti e ouvir um "amor, vem cá ver isso" do outro lado da nossa casa.'],
        ['white innovator', 'fechada', '#f3f1fb', 'lisa', '', 'nem a máquina conseguiria calcular a quantidade de vezes que eu penso em ti durante um único dia.'],
        ['world peace', 'fechada', '#ffc552', 'chama', '#f0705a', 'espero que um dia a distância entre guarulhos e mossoró seja só uma historinha que a gente conte deitadas na nossa cama.'],
        ['sweet rosy', 'classica', '#d583c0', 'degrade', '#f3bfe0', 'mesmo que eu nunca consiga te converter de meizini pra meichae, pelo menos já consegui te converter em minha namorada.'],
        ['upstar', 'dobrada', '#fbb3cb', 'borda', '#fff0f5', 'quero conhecer todas as versões de julinha que a vida ainda vai me apresentar. inclusive aquela senhorinha que vai continuar me contando as fofocas dos famosos.'],
        ['the cure', 'classica', '#f26f86', 'degrade', '#ffb0b4', 'tu não precisa ser a heroína de gotham o tempo inteiro, princesa. deixa eu cuidar um pouquinho de ti também.'],
        ['verandi', 'classica', '#c92336', 'borda', '#ffc233', 'em algum universo, maysilka e fuffy tiveram seus finais felizes. neste aqui, eu quero construir o nosso contigo.'],
        ['vikareus', 'franja', '#f0532f', 'listras', '#ffb45e', 'eu poderia passar horas explicando como funciona um microcontrolador, mas ainda não desenvolvi uma explicação cientificamente satisfatória pra quantidade de sentimentos gays que tu me proporciona.'],
        ['yellow flight', 'classica', '#ffe14d', 'degrade', '#fff3a0', 'nunca vou achar menos interessante uma história só porque tu já me contou ela antes. eu gosto de ouvir a tua voz, de ver a tua empolgação e de conhecer as coisas pelos teus olhinhos.'],
        ['white dream', 'classica', '#fbf8ff', 'lisa', '', 'não existe nenhuma versão tua que tu precise esconder de mim pra continuar sendo amada. eu te quero inteirinha, meu bem.'],
        ['striped bellona', 'classica', '#ffcb2e', 'listras', '#dd2f2f', 'quero um dia ter uma casa cheia de legos, livrinhos, referências que só a gente entende e evidências incontestáveis de que duas mulheres muito gays moram ali.'],
        ['world beauty', 'classica', '#ee4b35', 'chama', '#ffbf4a', 'se um dia tu não conseguir encontrar nada de bonito em ti mesma, pode me procurar. eu tenho uma lista bastante extensa e pretendo continuar atualizando ela.'],
        ['world fire', 'pontuda', '#e8301f', 'degrade', '#ff7a2e', 'em qualquer distrito, em qualquer universo, em qualquer linha temporal, que sorte a minha existir justamente naquele em que sou tua namorada.'],
        ['verona', 'dobrada', '#fff0b3', 'lisa', '', 'eu não quero dividir contigo somente os grandes acontecimentos da vida. quero dividir as compras do mês, as louças pra lavar, as terças-feiras tediosas e o último pedacinho da sobremesa (isso sim é amor).'],
        ['viking', 'franja', '#ff9a2e', 'chama', '#e2452c', 'o birdflash provavelmente é o projeto de software mais gay que eu já desenvolvi. e, entre todos os projetos da minha vida, é o único que eu espero nunca finalizar.'],
        ['world\'s favorite', 'classica', '#e23a2e', 'borda', '#ffd24a', 'caso tu tenha esquecido hoje: tu é minha princesa, minha melhor amiga, minha bissexualzinha, minha nightwing, minha shaw, meu amorzinho e a garota com quem eu quero compartilhar todas as versões do meu futuro.']
    ];
    const TOTAL = TULIPAS.length;

    // a = pétala da frente, b = pétalas de trás
    const FORMAS = {
        G: {
            classica: ['..b...a...b..', '.bbb.aaa.bbb.', '.bbbaaaaabbb.', 'bbbaaaaaaabbb', 'bbbaaaaaaabbb', 'bbaaaaaaaaabb', 'bbaaaaaaaaabb', 'bbaaaaaaaaabb', 'bbaaaaaaaaabb', 'bbaaaaaaaaabb', '.bbaaaaaaabb.', '.bbaaaaaaabb.', '..bbaaaaabb..', '...bbaaabb...', '.....bbb.....'],
            fechada: ['......a......', '.....aaa.....', '....aaaaa....', '...baaaaab...', '..bbaaaaabb..', '..baaaaaaab..', '.bbaaaaaaabb.', '.bbaaaaaaabb.', '.bbaaaaaaabb.', '.bbaaaaaaabb.', '.bbaaaaaaabb.', '..bbaaaaabb..', '..bbaaaaabb..', '...bbaaabb...', '.....bbb.....'],
            pontuda: ['b.....a.....b', 'bb....a....bb', 'bb...aaa...bb', '.bb..aaa..bb.', '.bbbaaaaabbb.', '.bbbaaaaabbb.', '.bbaaaaaaabb.', '.bbaaaaaaabb.', '.bbaaaaaaabb.', '.bbaaaaaaabb.', '.bbaaaaaaabb.', '..bbaaaaabb..', '..bbaaaaabb..', '...bbaaabb...', '.....bbb.....'],
            dobrada: ['.............', '...bb...bb...', '..bbbbabbbb..', '.bbbaaaaabbb.', 'bbbaaaaaaabbb', 'baabaaaaabaab', 'aaaabaaabaaaa', 'aaaaabbbaaaaa', 'aaaaaabaaaaaa', 'baaaaabaaaaab', 'bbaaaabaaaabb', '.bbaaabaaabb.', '..bbaabaabb..', '...bbbbbbb...', '.....bbb.....'],
            franja: ['.b..a.a.a..b.', '.bb.aaaaa.bb.', 'b.baaaaaaab.b', 'bbbaaaaaaabbb', '.bbaaaaaaabb.', 'bbaaaaaaaaabb', 'b.aaaaaaaaa.b', 'bbaaaaaaaaabb', '.baaaaaaaaab.', 'bbbaaaaaaabbb', '.bbaaaaaaabb.', '.bbbaaaaabbb.', '..bbaaaaabb..', '...bbaaabb...', '.....bbb.....']
        },
        M: {
            classica: ['.b..a..b.', '.bbaaabb.', 'bbaaaaabb', 'bbaaaaabb', 'bbaaaaabb', 'bbaaaaabb', '.baaaaab.', '.bbaaabb.', '...bbb...'],
            fechada: ['....a....', '...aaa...', '..baaab..', '..baaab..', '.bbaaabb.', '.bbaaabb.', '.bbaaabb.', '..baaab..', '...bbb...'],
            pontuda: ['b...a...b', 'bb..a..bb', '.b.aaa.b.', '.bbaaabb.', '.baaaaab.', '.baaaaab.', '.bbaaabb.', '..baaab..', '...bbb...'],
            dobrada: ['..bb.bb..', '.bbaaabb.', 'bbaaaaabb', 'aabaaabaa', 'aaabbbaaa', 'aaaabaaaa', 'baaabaaab', '.bbabbab.', '...bbb...'],
            franja: ['b..a.a..b', '.bbaaabb.', 'bbaaaaabb', '.baaaaab.', 'bbaaaaabb', 'b.aaaaa.b', '.baaaaab.', '.bbaaabb.', '...bbb...']
        },
        P: {
            classica: ['b.a.b', 'baaab', 'baaab', 'baaab', '.bbb.'], fechada: ['..a..', '.aab.', '.aab.', '.aab.', '..b..'],
            pontuda: ['b.a.b', 'b.a.b', 'baaab', '.aab.', '..b..'], dobrada: ['.bab.', 'baaab', 'aabaa', 'aabaa', '.bbb.'],
            franja: ['b.a.b', '.aaa.', 'baaab', 'baaab', '.bbb.']
        }
    };
    const CAULE = { G: 14, M: 10, P: 5 };
    const CORACAO = ['.xx.xx.', 'xxxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'];
    const NIGHTWING = ['x.......x', 'xx..x..xx', '.xxxxxxx.', '..xxxxx..', '....x....'];

    // ---------- pincéis ----------
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const R = (c, x, y, w, h, cor) => {
        c.fillStyle = cor;
        c.fillRect(Math.round(x), Math.round(y), w, h);
    };
    function bola(c, cx, cy, r, cor) {
        for (let y = -r; y <= r; y += 1) {
            const w = Math.floor(Math.sqrt(r * r + r * .8 - y * y));
            R(c, Math.round(cx) - w, Math.round(cy) + y, w * 2 + 1, 1, cor);
        }
    }
    function mapa(c, linhas, x, y, cor) {
        linhas.forEach((linha, j) => [...linha].forEach((p, i) => {
            if (p !== '.') R(c, Math.round(x) + i, Math.round(y) + j, 1, 1, cor);
        }));
    }
    function folha(w, h, desenhar) {
        const s = document.createElement('canvas');
        s.width = w;
        s.height = h;
        desenhar(s.getContext('2d'));
        return s;
    }
    // Sprite com contorno de 1px, igual ao do 24.12.
    function sprite(w, h, desenhar, contorno = INK) {
        const cru = folha(w + 2, h + 2, c => {
            c.translate(1, 1);
            desenhar(c);
        });
        const sombra = folha(w + 2, h + 2, c => {
            c.drawImage(cru, 0, 0);
            c.globalCompositeOperation = 'source-in';
            R(c, 0, 0, w + 2, h + 2, contorno);
        });
        return folha(w + 2, h + 2, c => {
            [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => c.drawImage(sombra, x, y));
            c.drawImage(cru, 0, 0);
        });
    }
    const por = (c, s, x, y) => c.drawImage(s, Math.round(x) - 1, Math.round(y) - 1);
    const misturar = (cor, alvo, f) => '#' + [1, 3, 5].map(i => {
        const a = parseInt(cor.slice(i, i + 2), 16);
        const b = parseInt(alvo.slice(i, i + 2), 16);
        return Math.round(a + (b - a) * f).toString(16).padStart(2, '0');
    }).join('');
    const sorte = n => {
        const s = Math.sin(n * 127.1 + 11.7) * 43758.5453;
        return s - Math.floor(s);
    };
    const suave = t => t * t * (3 - 2 * t);

    // ---------- tulipas ----------
    const cache = {};
    function cabeca(id, tam) {
        const chave = `${id}${tam}`;
        if (cache[chave]) return cache[chave];
        const [, forma, cor, desenho, outra] = TULIPAS[id];
        const linhas = FORMAS[tam][forma];
        const w = linhas[0].length;
        const h = linhas.length;
        const meio = (w - 1) / 2;
        const tras = misturar(cor, '#6a1f5a', .24);
        const luz = misturar(cor, '#ffffff', .42);
        const ler = (x, y) => (linhas[y] || '')[x] || '.';
        cache[chave] = sprite(w, h, c => {
            for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) {
                const p = ler(x, y);
                if (p === '.') continue;
                let tom = p === 'a' ? cor : tras;
                const alt = y / (h - 1);
                const dist = Math.abs(x - meio);
                if (desenho === 'borda' && (p === 'a' ? ler(x, y - 1) !== 'a' || ler(x - 1, y) !== 'a' || ler(x + 1, y) !== 'a' : ler(x, y - 1) === '.')) tom = p === 'a' ? outra : misturar(outra, '#6a1f5a', .14);
                if (desenho === 'chama' && p === 'a' && dist <= (alt - .12) * w * .26) tom = outra;
                if (desenho === 'degrade' && (alt < .3 || (alt < .5 && (x + y) % 2))) tom = p === 'a' ? outra : misturar(outra, '#6a1f5a', .2);
                if (desenho === 'listras' && (x * 2 + Math.floor(y / 3)) % 5 < 2) tom = p === 'a' ? outra : misturar(outra, '#6a1f5a', .2);
                // brilho na pétala da frente
                if (tam === 'G' && p === 'a' && x === 4 && alt > .3 && alt < .62) tom = luz;
                if (tam === 'M' && p === 'a' && x === 3 && alt > .3 && alt < .6) tom = luz;
                R(c, x, y, 1, 1, tom);
            }
        }, misturar(cor, '#3a1240', .74));
        return cache[chave];
    }
    function pe(tam) {
        if (cache[`pe${tam}`]) return cache[`pe${tam}`];
        const h = CAULE[tam];
        const w = { G: 15, M: 11, P: 5 }[tam];
        const m = (w - 1) / 2;
        cache[`pe${tam}`] = sprite(w, h, c => {
            const lado = (x, y, k, cor) => {
                R(c, m - x, y, 1, k, cor);
                R(c, m + x, y, 1, k, cor);
            };
            if (tam === 'P') lado(1, 2, 3, '#4fa35c');
            if (tam === 'M') [[2, 6, 4], [3, 4, 5], [4, 3, 4]].forEach(([x, y, k]) => lado(x, y, k, x === 3 ? '#7ccb6e' : '#4fa35c'));
            if (tam === 'G') [[2, 9, 5], [3, 6, 8], [4, 4, 8], [5, 2, 7], [6, 1, 4]].forEach(([x, y, k]) => lado(x, y, k, x === 4 || x === 5 ? '#7ccb6e' : '#4fa35c'));
            R(c, m, 0, 1, h, '#5fb565');
            if (tam === 'G') R(c, m + 1, 0, 1, h, '#3f8a52');
        }, '#24513f');
        return cache[`pe${tam}`];
    }
    // (x, y) é o pé da tulipa; p vai de 0 (terra) a 1 (aberta).
    function tulipa(c, id, tam, x, y, p = 1, vento = 0) {
        if (p <= 0) return;
        const base = pe(tam);
        const h = Math.max(2, Math.round((CAULE[tam] + 2) * Math.min(1, p * 1.7)));
        const px = Math.round(x) - (base.width - 1) / 2;
        const topo = Math.round(y) - h;
        c.drawImage(base, 0, 0, base.width, h, Math.floor(px), topo, base.width, h);
        if (p < .4) return;
        const menor = p < .62 ? 'P' : p < .8 && tam === 'G' ? 'M' : tam;
        const flor = cabeca(id, tam === 'P' ? 'P' : menor);
        const pulo = p > .8 && p < .95 && tam !== 'P' ? 2 : 0;
        c.drawImage(flor, Math.floor(px + (base.width - flor.width) / 2) + vento, topo - flor.height + 3 - pulo);
    }

    // ---------- bonequinhas ----------
    const JULIA = { cabelo: '#3b2a3d', escuro: '#281b2c', brilho: '#6d536c', pele: '#ffe3d3', sombra: '#f0bfae', olho: '#6b4636', roupa: '#28345c', roupaEscura: '#1c2545', calca: '#8fa6dc', sapato: '#fff', fim: 38, estampa: c => mapa(c, NIGHTWING, 15, 33, '#4cc3ff') };
    const DUDA = { cabelo: '#6e4a33', escuro: '#4e3222', brilho: '#966b4b', pele: '#ffe6d8', sombra: '#f2c5b3', olho: '#6b4636', roupa: '#f5ead8', roupaEscura: '#d3c1ab', calca: '#56649a', sapato: '#e5506b', fim: 36, oculos: true, estampa: c => mapa(c, CORACAO, 16, 33, '#e5506b') };

    // Mesma cabecinha do 24.12, agora de corpo inteiro (38 x 60).
    function boneca(p, calma) {
        return sprite(38, 60, c => {
            const TRACO = '#b04a62';
            const faixa = (y, w, cor, h = 1) => R(c, 19 - w / 2, y, w, h, cor);
            const par = (x, y, w, h, cor) => {
                R(c, x, y, w, h, cor);
                R(c, 38 - x - w, y, w, h, cor);
            };
            [14, 20, 24, 26, 28, 30, 32, 32].forEach((w, y) => faixa(y, w, p.cabelo));
            faixa(8, 34, p.cabelo, p.fim - 8);
            par(3, p.fim, 7, 2, p.cabelo);
            par(2, 18, 2, p.fim - 20, p.escuro);
            // corpo
            par(12, 46, 6, 11, p.calca);
            par(17, 46, 1, 11, misturar(p.calca, INK, .35));
            par(11, 56, 7, 4, p.sapato);
            faixa(46, 14, p.calca, 2);
            faixa(24, 8, p.sombra, 6);
            faixa(29, 16, p.roupa);
            faixa(30, 20, p.roupa, 2);
            faixa(32, 16, p.roupa, 14);
            faixa(29, 6, p.pele);
            faixa(45, 16, p.roupaEscura);
            par(8, 31, 4, 9, p.roupa);
            par(11, 33, 1, 8, p.roupaEscura);
            par(8, 40, 3, 3, p.pele);
            p.estampa(c);
            par(4, 22, 4, p.fim - 24, p.cabelo);
            // rosto
            faixa(4, 22, p.pele, 2);
            faixa(6, 24, p.pele, 15);
            [24, 22, 20, 16].forEach((w, i) => faixa(21 + i, w, p.pele));
            faixa(25, 10, p.sombra);
            [12, 11, 9, 7, 6, 5, 4, 3, 3, 2, 2, 1, 1, 1].forEach((w, i) => par(7, 4 + i, w, 1, p.cabelo));
            faixa(1, 2, p.escuro, 3);
            par(10, 2, 5, 1, p.brilho);
            par(8, 3, 3, 1, p.brilho);
            par(6, 5, 2, 2, p.brilho);
            par(9, 20, 4, 2, '#ff9fab');
            if (calma) {
                [11, 22].forEach(x => {
                    R(c, x, 17, 1, 1, INK);
                    R(c, x + 1, 16, 3, 1, INK);
                    R(c, x + 4, 17, 1, 1, INK);
                });
            } else {
                [11, 23].forEach((x, i) => {
                    R(c, x, 14, 4, 5, INK);
                    R(c, x + 1, 13, 2, 1, INK);
                    R(c, x + 1, 17, 2, 1, p.olho);
                    R(c, x + 1, 14, 2, 1, '#fff');
                    R(c, x + 1, 15, 1, 1, '#fff');
                    R(c, i ? x + 4 : x - 1, 14, 1, 1, INK);
                });
            }
            par(12, 10, 3, 1, p.escuro);
            par(16, 20, 1, 1, TRACO);
            faixa(21, 4, TRACO);
            if (p.oculos) {
                const ARO = '#6b3f45';
                [9, 21].forEach(x => {
                    R(c, x + 1, 12, 6, 1, ARO);
                    R(c, x + 1, 20, 6, 1, ARO);
                    R(c, x, 13, 1, 7, ARO);
                    R(c, x + 7, 13, 1, 7, ARO);
                    R(c, x + 5, 14, 1, 1, '#fff');
                });
                faixa(15, 4, ARO);
            }
        });
    }
    // Júlia pequenininha, pra andar no jardim (16 x 25).
    function miniJulia(passo, pisca) {
        const p = JULIA;
        return sprite(16, 25, c => {
            R(c, 3, 0, 10, 1, p.cabelo);
            R(c, 2, 1, 12, 1, p.cabelo);
            R(c, 1, 2, 14, 14, p.cabelo);
            R(c, 1, 16, 3, 1, p.cabelo);
            R(c, 12, 16, 3, 1, p.cabelo);
            R(c, 4, 1, 3, 1, p.brilho);
            R(c, 3, 5, 10, 7, p.pele);
            R(c, 4, 4, 8, 1, p.pele);
            R(c, 5, 12, 6, 1, p.pele);
            R(c, 7, 3, 2, 1, p.pele);
            [[3, 5, 2], [11, 5, 2], [3, 4, 2], [11, 4, 2]].forEach(([x, y, w]) => R(c, x, y, w, 1, p.cabelo));
            [5, 9].forEach(x => (pisca ? R(c, x, 9, 2, 1, INK) : (R(c, x, 7, 2, 3, INK), R(c, x, 7, 1, 1, '#fff'))));
            R(c, 3, 10, 2, 1, '#ff9fab');
            R(c, 11, 10, 2, 1, '#ff9fab');
            R(c, 7, 11, 2, 1, '#b04a62');
            R(c, 4, 13, 8, 7, p.roupa);
            R(c, 3, 14, 1, 4, p.roupaEscura);
            R(c, 12, 14, 1, 4, p.roupaEscura);
            mapa(c, ['x...x', 'xxxxx', '..x..'], 6, 14, '#4cc3ff');
            R(c, 5, 20, 2, passo === 1 ? 2 : 4, p.calca);
            R(c, 9, 20, 2, passo === 2 ? 2 : 4, p.calca);
            R(c, 4, passo === 1 ? 22 : 23, 3, 2, p.sapato);
            R(c, 9, passo === 2 ? 22 : 23, 3, 2, p.sapato);
        });
    }

    // ---------- pedacinhos do cenário ----------
    const nuvem = folha(30, 11, c => {
        [[9, 6, 4], [16, 5, 5], [23, 7, 3], [4, 8, 2]].forEach(([x, y, r]) => bola(c, x, y, r, '#fff7f2'));
        R(c, 2, 9, 26, 2, '#ffe3e0');
    });
    const moinhoCorpo = sprite(19, 32, c => {
        for (let y = 0; y < 24; y += 1) {
            const w = 9 + Math.floor(y / 4);
            R(c, 9 - Math.floor(w / 2), 8 + y, w, 1, '#fff0dc');
            R(c, 9 + Math.floor(w / 2) - 2, 8 + y, 3, 1, '#e6c9b4');
        }
        [3, 5, 7, 9, 11, 11, 11, 11].forEach((w, y) => R(c, 9 - (w - 1) / 2, y, w, 1, '#d8506a'));
        R(c, 7, 24, 5, 8, '#8a4f4a');
        R(c, 8, 14, 3, 4, '#6fa8d8');
    });
    function moinho(c, x, y, giro) {
        por(c, moinhoCorpo, x - 9, y - 32);
        const cx = x;
        const cy = y - 26;
        for (let k = 0; k < 4; k += 1) {
            const a = giro + k * Math.PI / 2;
            for (let i = 2; i < 17; i += 1) {
                const px = cx + Math.cos(a) * i;
                const py = cy + Math.sin(a) * i;
                R(c, px, py, 1, 1, INK);
                if (i > 4) [1, 2, 3].forEach(l => R(c, px - Math.sin(a) * l, py + Math.cos(a) * l, 1, 1, l === 3 ? '#b98f8f' : '#fff'));
            }
        }
        R(c, cx - 1, cy - 1, 3, 3, INK);
    }
    function borboleta(c, x, y, t, cor) {
        const aberta = Math.floor(t * 6) % 2;
        R(c, x, y, 1, 3, INK);
        R(c, x - (aberta ? 3 : 2), y - 1, aberta ? 3 : 2, 2, cor);
        R(c, x + 1, y - 1, aberta ? 3 : 2, 2, cor);
        R(c, x - (aberta ? 2 : 1), y + 1, aberta ? 2 : 1, 2, misturar(cor, '#ffffff', .4));
        R(c, x + 1, y + 1, aberta ? 2 : 1, 2, misturar(cor, '#ffffff', .4));
    }
    function seta(c, x, y, t) {
        const d = Math.round(y) + Math.floor(t * 2) % 2;
        [[4, -1, 3], [3, 2, 1], [2, 3, 1], [1, 4, 1]].forEach(([w, k, h]) => R(c, x - w, d + k, w * 2 + 1, h, INK));
        [[3, 0], [2, 1], [1, 2], [0, 3]].forEach(([w, k]) => R(c, x - w, d + k, w * 2 + 1, 1, '#fff'));
    }
    const CEU = ['#a9b8f0', '#bcbdf2', '#d2c2f0', '#e8c8ea', '#f8cfdf', '#ffd9d2', '#ffe5c8'];
    function ceu(c, w, h) {
        const passo = Math.ceil(h / CEU.length);
        CEU.forEach((cor, i) => R(c, 0, i * passo, w, passo + 1, cor));
        CEU.slice(1).forEach((cor, i) => {
            for (let x = i % 2; x < w; x += 2) R(c, x, (i + 1) * passo - 1, 1, 1, cor);
        });
    }
    function morros(c, w, base) {
        for (let x = 0; x < w; x += 1) {
            const a = Math.round(13 + Math.sin(x / 23) * 5 + Math.sin(x / 9 + 1) * 1.5);
            const b = Math.round(7 + Math.sin(x / 31 + 2) * 4 + Math.sin(x / 7) * 1);
            R(c, x, base - a, 1, a, '#a9b5dc');
            R(c, x, base - b, 1, b, '#8cc3a4');
        }
    }

    // ---------- memória do aparelho ----------
    function lerSave() {
        try {
            const s = JSON.parse(localStorage.getItem(SAVE) || 'null') || {};
            const lidas = Array.isArray(s.lidas) ? s.lidas : [];
            return {
                lidas: lidas.filter((n, i) => Number.isInteger(n) && n >= 0 && n < TOTAL && lidas.indexOf(n) === i),
                fim: Boolean(s.fim)
            };
        } catch (e) {
            return { lidas: [], fim: false };
        }
    }
    const save = lerSave();
    function salvar() {
        try {
            localStorage.setItem(SAVE, JSON.stringify(save));
        } catch (e) { /* navegação privada: o jardim só não fica guardado */ }
    }

    // ---------- caixa de diálogo ----------
    function criarFala(fala, leitor) {
        let relogio = 0;
        let completar = null;
        return {
            get digitando() {
                return Boolean(completar);
            },
            completar() {
                completar?.();
            },
            dizer(t) {
                clearInterval(relogio);
                completar = null;
                leitor.textContent = t;
                const visivel = document.createElement('span');
                const resto = document.createElement('span');
                resto.className = 'jardim-resto';
                fala.replaceChildren(visivel, resto);
                let n = calmo ? t.length : 0;
                const mostrar = () => {
                    visivel.textContent = t.slice(0, n);
                    resto.textContent = t.slice(n);
                };
                mostrar();
                if (calmo) return;
                completar = () => {
                    clearInterval(relogio);
                    completar = null;
                    n = t.length;
                    mostrar();
                };
                relogio = setInterval(() => {
                    n += 1;
                    mostrar();
                    if (n >= t.length) completar?.();
                }, 24);
            }
        };
    }

    // 15 quadros por segundo, só enquanto a tela está visível.
    function animar(tela, passo) {
        let quadro = 0;
        let antes = 0;
        const rodar = agora => {
            quadro = requestAnimationFrame(rodar);
            const dt = (agora - antes) / 1000;
            if (dt < 1 / 15) return;
            antes = agora;
            passo(Math.min(dt, .2));
        };
        const ligar = () => {
            if (!quadro) quadro = requestAnimationFrame(rodar);
        };
        const desligar = () => {
            cancelAnimationFrame(quadro);
            quadro = 0;
        };
        passo(0);
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(([visto]) => (visto.isIntersecting ? ligar() : desligar())).observe(tela);
        } else ligar();
    }

    function abrirVista(nome) {
        document.querySelectorAll('.app-view').forEach(view => view.classList.toggle('active', view.dataset.view === nome));
        document.body.dataset.birdflashView = nome;
    }
    const rolar = (alvo, bloco = 'start') => alvo?.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: bloco });

    // =====================================================
    // 1. O JARDIM (página inicial)
    // =====================================================
    function iniciarJardim() {
        const root = document.getElementById('jardim');
        const tela = document.getElementById('jardim-tela');
        if (!root || !tela) return;
        const W = 180;
        const H = 136;
        const ctx = tela.getContext('2d');
        const voz = criarFala(document.getElementById('jardim-fala'), document.getElementById('jardim-leitor'));
        const PARADAS = { campo: [40, 112], floricultura: [90, 101], canteiro: [142, 112] };
        const passos = [0, 1, 2].map(n => miniJulia(n, false));
        const pisca = miniJulia(0, true);

        const loja = sprite(54, 48, c => {
            R(c, 4, 12, 46, 36, '#fff0dc');
            R(c, 4, 12, 46, 2, '#e6c9b4');
            R(c, 8, 0, 38, 9, '#c9566f');
            R(c, 5, 4, 44, 5, '#c9566f');
            R(c, 8, 1, 38, 1, '#e88a9b');
            for (let i = 0; i < 9; i += 1) {
                const cor = i % 2 ? '#fff' : '#ff8fa8';
                R(c, i * 6, 10, 6, 7, cor);
                R(c, i * 6 + 1, 17, 4, 1, cor);
            }
            R(c, 22, 23, 11, 25, '#7a5590');
            R(c, 24, 26, 7, 10, '#bfe4f5');
            R(c, 30, 39, 1, 2, '#ffd34d');
            [[8, 23], [37, 23]].forEach(([x, y]) => {
                R(c, x - 1, y - 1, 12, 13, '#7a5590');
                R(c, x, y, 10, 11, '#bfe4f5');
                R(c, x + 1, y + 1, 2, 4, '#fff');
            });
            mapa(c, CORACAO, 24, 1, '#fff');
        });
        const balde = cor => sprite(8, 7, c => {
            R(c, 0, 0, 8, 2, misturar(cor, '#ffffff', .4));
            R(c, 1, 2, 6, 5, cor);
        });
        const baldes = [balde('#6fa8d8'), balde('#e8a54c'), balde('#8a78c8')];
        const regador = sprite(13, 9, c => {
            R(c, 3, 2, 7, 7, '#6fb7d8');
            R(c, 4, 0, 5, 1, '#6fb7d8');
            R(c, 10, 5, 2, 1, '#6fb7d8');
            R(c, 11, 3, 2, 2, '#a9dcf0');
            R(c, 0, 3, 1, 4, '#6fb7d8');
            R(c, 1, 2, 2, 1, '#6fb7d8');
            R(c, 1, 7, 2, 1, '#6fb7d8');
        });
        const fundo = folha(W, H, c => {
            ceu(c, W, 60);
            bola(c, 150, 17, 8, '#fff3c4');
            bola(c, 150, 17, 6, '#fffbe6');
            morros(c, W, 62);
            R(c, 0, 60, W, H - 60, '#8fd07c');
            for (let i = 0; i < 90; i += 1) {
                const x = Math.floor(sorte(i) * W);
                const y = 64 + Math.floor(sorte(i + 200) * 70);
                R(c, x, y, 1, 2, '#6fb565');
                R(c, x + 1, y + 1, 1, 1, '#6fb565');
            }
            // caminhos
            const trilha = (x0, y0, x1, y1) => {
                for (let i = 0; i <= 40; i += 1) {
                    const f = i / 40;
                    bola(c, x0 + (x1 - x0) * f, y0 + (y1 - y0) * suave(f), 5, '#f1d9ac');
                }
            };
            trilha(90, 140, 90, 86);
            trilha(90, 126, 40, 111);
            trilha(90, 126, 142, 111);
            for (let i = 0; i < 16; i += 1) R(c, 87 + sorte(i + 5) * 7, 88 + sorte(i + 60) * 46, 2, 1, '#d9b985');
            // campo
            [[80, 58], [89, 62], [98, 64]].forEach(([y, w]) => {
                R(c, 2, y, w, 5, '#9a6650');
                R(c, 2, y, w, 1, '#b98368');
            });
            // canteiro com cerquinha
            R(c, 118, 82, 58, 20, '#8a5a48');
            R(c, 119, 83, 56, 18, '#a8705a');
            for (let x = 122; x < 174; x += 8) for (let y = 86; y < 100; y += 5) R(c, x + (y % 2) * 3, y, 3, 1, '#8a5a48');
            por(c, loja, 63, 38);
        });
        const cerca = folha(66, 14, c => {
            for (let x = 0; x < 64; x += 8) {
                R(c, x, 1, 5, 13, INK);
                R(c, x + 1, 0, 3, 1, INK);
                R(c, x + 1, 1, 3, 12, '#fff');
            }
            R(c, 0, 5, 64, 3, '#fff');
            R(c, 0, 8, 64, 1, '#d5c7dc');
        });

        const julia = { x: 90, y: 124, alvo: null, ao: null };
        let t = 0;
        function desenhar(dt) {
            if (!calmo) t += dt;
            if (julia.alvo) {
                const dx = julia.alvo[0] - julia.x;
                const dy = julia.alvo[1] - julia.y;
                const d = Math.hypot(dx, dy);
                const anda = calmo ? d : Math.min(d, dt * 48);
                if (d > .5) {
                    julia.x += dx / d * anda;
                    julia.y += dy / d * anda;
                } else {
                    const { ao } = julia;
                    julia.alvo = null;
                    julia.ao = null;
                    ao?.();
                }
            }
            ctx.drawImage(fundo, 0, 0);
            ctx.drawImage(nuvem, Math.round((t * 2 + 10) % (W + 40)) - 35, 6);
            ctx.drawImage(nuvem, Math.round((t * 1.3 + 118) % (W + 40)) - 35, 19);
            moinho(ctx, 24, 76, t * .5);

            // as tulipas que ela já abriu no campo aparecem aqui também
            for (let i = 0; i < TOTAL; i += 1) {
                const linha = Math.floor(i / 9);
                const x = 6 + (i % 9) * 6.4 + linha * 1.5;
                const y = 84 + linha * 9;
                if (save.lidas.includes(i)) tulipa(ctx, i, 'P', x, y, 1, 0);
                else R(ctx, x - 1, y - 2, 2, 1, '#6fb565');
            }
            // baldes na frente da floricultura
            [[66, 82, 0], [74, 85, 1], [107, 82, 2]].forEach(([x, y, n]) => {
                [[2, 8], [6, 13], [4, 21]].forEach(([dx, id], k) => {
                    ctx.drawImage(cabeca((id + n * 3) % TOTAL, 'P'), x + dx - 3, y - 6 - (k === 2 ? 3 : 0));
                });
                por(ctx, baldes[n], x, y);
            });
            // canteiro: por enquanto, só um brotinho
            R(ctx, 146, 90, 1, 4, '#3f8a52');
            R(ctx, 144, 89, 2, 2, '#7ccb6e');
            R(ctx, 147, 88, 2, 2, '#7ccb6e');
            ctx.drawImage(cerca, 116, 96);
            por(ctx, regador, 163, 108);

            const quadro = julia.alvo ? 1 + Math.floor(t * 6) % 2 : 0;
            R(ctx, julia.x - 7, julia.y - 1, 14, 2, 'rgba(60,40,70,.25)');
            por(ctx, !julia.alvo && t % 4 > 3.85 ? pisca : passos[quadro], julia.x - 8, julia.y - 25);
            // moitinhas da frente
            [[4, 0], [18, 13], [164, 5], [176, 2]].forEach(([x, id]) => {
                tulipa(ctx, id, 'M', x, 136, 1, !calmo && Math.sin(t * 1.4 + x) > .7 ? 1 : 0);
            });
            borboleta(ctx, Math.round(60 + Math.sin(t * .5) * 34), Math.round(70 + Math.sin(t * 1.3) * 9), t, '#ffd34d');
            borboleta(ctx, Math.round(128 + Math.sin(t * .6 + 2) * 26), Math.round(76 + Math.cos(t * 1.1) * 8), t + .1, '#ff8fc0');
        }

        root.querySelectorAll('[data-jardim-caminho]').forEach(botao => botao.addEventListener('click', () => {
            const nome = botao.dataset.jardimCaminho;
            voz.dizer(FALAS[nome] || FALAS.indo);
            julia.alvo = PARADAS[nome];
            julia.ao = nome === 'campo' ? () => setTimeout(() => {
                // se ela já saiu da página inicial, ninguém puxa de volta
                if (!document.getElementById('home-view').classList.contains('active')) return;
                abrirVista('campo');
                window.scrollTo(0, 0);
                julia.x = 90;
                julia.y = 124;
                voz.dizer(FALAS.jardimVolta);
            }, 350) : null;
        }));

        voz.dizer(save.lidas.length ? FALAS.jardimVolta : FALAS.jardim);
        animar(tela, desenhar);

        // "voltar pro jardim" cai direto no jardim, e não no topo da página
        document.querySelectorAll('[data-ir-jardim]').forEach(botao => botao.addEventListener('click', () => {
            abrirVista('home');
            requestAnimationFrame(() => rolar(root, 'center'));
        }));
    }

    // =====================================================
    // 2. O CAMPO
    // =====================================================
    function iniciarCampo() {
        const root = document.getElementById('campo');
        const tela = document.getElementById('campo-tela');
        if (!root || !tela) return;
        // A tela mostra um pedaço (156 x 180) de um mundo maior (312 x 360).
        // No fim a câmera se afasta e o mundo inteiro aparece.
        const MW = 312;
        const MH = 360;
        const OX = 78;
        const OY = 60;
        const HORIZONTE = 62;
        const ctx = tela.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        const mundo = document.createElement('canvas');
        mundo.width = MW;
        mundo.height = MH;
        const m = mundo.getContext('2d');

        const terra = document.getElementById('campo-terra');
        const jogo = document.getElementById('campo-jogo');
        const conta = document.getElementById('campo-conta');
        const ver = document.getElementById('campo-ver');
        const carta = document.getElementById('campo-carta');
        const colecao = document.getElementById('campo-colecao');
        const denovo = document.getElementById('campo-denovo');
        const voz = criarFala(document.getElementById('campo-fala'), document.getElementById('campo-leitor'));

        const LINHAS = [[92, 25, 'M'], [108, 27, 'M'], [127, 28, 'G'], [149, 29, 'G'], [174, 30, 'G']];
        const lugares = LINHAS.flatMap(([y, vao, tam], r) => [0, 1, 2, 3, 4].map(i => ({
            x: Math.round(78 + (i - 2) * vao + (r % 2 ? vao / 4 : -vao / 4)), y, tam
        })));

        // As tulipas que brotam pelo caminho, em punhados da mesma cor.
        const mudas = [];
        for (let y = 80, r = 0; y < 182; y += 5 + (y - HORIZONTE) * .035, r += 1) {
            const vao = 6.5 + (y - HORIZONTE) * .035;
            for (let x = 3 + (r % 2) * vao / 2, k = 0; x < 156; x += vao, k += 1) {
                const n = r * 40 + k;
                const px = Math.round(x + (sorte(n) - .5) * 4);
                const punhado = Math.floor((px + Math.sin(y / 11) * 9) / 25) + Math.floor(y / 21) * 9;
                mudas.push({
                    x: px, y: Math.round(y + (sorte(n + 500) - .5) * 3), tam: y < 98 ? 'P' : 'M',
                    id: Math.floor(sorte(sorte(n + 900) > .84 ? n : punhado + 3000) * TOTAL), idade: -1
                });
            }
        }

        // O campo sem fim da última cena, em faixas de cor como os da Holanda.
        const infinito = [];
        for (let y = 67, r = 0; y < 306; y += 3.4 + (y - HORIZONTE) * .038, r += 1) {
            const vao = 5 + (y - HORIZONTE) * .062;
            for (let x = -OX - (r % 2) * vao / 2; x < MW - OX + 8; x += vao) {
                const px = Math.round(x + (sorte(r * 91 + x) - .5) * 2);
                if (y > 252 && y < 276 && Math.abs(px - 78) < 38) continue;
                const cor = sorte(r * 13 + x * 3) > .82 ? Math.floor(sorte(x + r) * TOTAL) : Math.floor(r / 2) * 7 % TOTAL;
                infinito.push({ x: px, y: Math.round(y), id: cor, tam: y < 104 ? 'P' : y < 168 ? 'M' : 'G', atraso: Math.hypot(px - 78, (y - 130) * .7) / 150 });
            }
        }

        const cenario = folha(MW, MH, c => {
            ceu(c, MW, OY + HORIZONTE);
            bola(c, OX + 118, OY + 26, 13, '#ffeec0');
            bola(c, OX + 118, OY + 26, 10, '#fffbe6');
            morros(c, MW, OY + HORIZONTE + 2);
            c.translate(0, OY);
            R(c, 0, HORIZONTE, MW, MH, '#8fd07c');
            const faixa = (y, h) => {
                R(c, 0, y, MW, h, '#9a6650');
                R(c, 0, y, MW, 1, '#b98368');
                R(c, 0, y + h - 1, MW, 1, '#7d4f42');
                for (let x = 0; x < MW; x += 7) R(c, x + sorte(x + y) * 6, y + 2 + sorte(x * 3 + y) * (h - 4), 2, 1, '#7d4f42');
            };
            [[67, 3], [74, 5], [86, 8], [101, 10], [118, 12], [139, 13], [162, 16], [192, 18], [224, 20], [260, 22]].forEach(([y, h]) => faixa(y, h));
            for (let i = 0; i < 240; i += 1) {
                const y = 66 + Math.floor(sorte(i + 40) * 230);
                const x = Math.floor(sorte(i + 900) * MW);
                R(c, x, y, 1, 2, '#6fb565');
                R(c, x + 1, y + 1, 1, 1, '#a9e08e');
            }
        });
        const envelope = sprite(13, 9, c => {
            R(c, 0, 0, 13, 9, '#fff8ec');
            for (let i = 0; i < 6; i += 1) {
                R(c, i, i, 1, 1, '#d9b9a8');
                R(c, 12 - i, i, 1, 1, '#d9b9a8');
            }
            mapa(c, ['x.x', 'xxx', '.x.'], 5, 3, '#e5506b');
        });
        const buque = sprite(30, 36, c => {
            // folhagem pra dar volume
            [[2, 10], [5, 5], [10, 2], [19, 2], [24, 5], [27, 10]].forEach(([x, y], i) => {
                R(c, x, y, 1, 12, '#3f8a52');
                for (let k = 0; k < 4; k += 1) R(c, x - 1 + (k % 2) * 2, y + k * 2, 1, 2, i % 2 ? '#7ccb6e' : '#4fa35c');
            });
            [[3, 11, 1], [5, 5, 5], [15, 14, 5], [14, 10, 0], [21, 2, 12], [9, 18, 12], [24, 10, 9]].forEach(([id, x, y]) => {
                c.drawImage(cabeca(id, 'M'), x - 1, y);
            });
            for (let y = 0; y < 15; y += 1) {
                const w = 21 - Math.floor(y * .9);
                R(c, 15 - Math.floor(w / 2), 21 + y, w, 1, '#fff3e0');
                R(c, 15 + Math.floor(w / 2) - 3, 21 + y, 2, 1, '#e8d3b8');
            }
            mapa(c, CORACAO, 12, 25, '#e5506b');
        });
        const bonecas = { julia: [boneca(JULIA, false), boneca(JULIA, true)], duda: [boneca(DUDA, false), boneca(DUDA, true)] };

        // ---------- estado ----------
        let t = 0;
        let fase = 'passear'; // passear, panorama, buque, carta
        let relogioFinal = 0;
        let camera = 'jogo';
        const CAMERAS = { jogo: [OX, OY, 156], longe: [0, 0, MW], perto: [OX, 172, 156] };
        const cam = [...CAMERAS.jogo];
        const julia = { x: 78, y: 132, alvo: null };
        const andando = [0, 1, 2].map(n => miniJulia(n, false));
        const piscando = miniJulia(0, true);
        let recados = []; // as tulipas com frase deste passeio
        let conversa = 'inicio'; // inicio, primeira, dica, frase
        let coracoes = [];
        let timers = [];
        const depois = (fn, ms) => timers.push(setTimeout(fn, ms));
        const cancelar = () => {
            timers.forEach(clearTimeout);
            timers = [];
        };

        function esconderRecados() {
            const misturadas = lista => lista.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
            const todas = TULIPAS.map((_, i) => i);
            const novas = misturadas(todas.filter(i => !save.lidas.includes(i)));
            // a última frase é a despedida: só aparece quando as outras já foram
            const ultima = novas.indexOf(TOTAL - 1);
            if (ultima >= 0) novas.push(novas.splice(ultima, 1)[0]);
            const frases = (novas.length ? novas : misturadas(todas)).slice(0, POR_PASSEIO);
            const escolhidos = [];
            for (let longe = 38; escolhidos.length < frases.length; longe -= 4) {
                misturadas(lugares).forEach(l => {
                    if (escolhidos.length < frases.length && l.x > 9 && l.x < 147 && Math.hypot(l.x - 78, l.y - 132) > 22
                        && escolhidos.every(o => o !== l && Math.hypot(o.x - l.x, o.y - l.y) > longe)) escolhidos.push(l);
                });
            }
            recados = frases.map((id, k) => ({ ...escolhidos[k], id, idade: -1, aberto: false }));
            mudas.forEach(f => {
                f.idade = -1;
                f.some = recados.some(r => Math.abs(r.x - f.x) < 9 && f.y - r.y > -4 && f.y - r.y < 9);
            });
        }

        function desenharMundo() {
            m.drawImage(cenario, 0, 0);
            m.save();
            m.translate(OX, OY);
            [[0, 1.5, 4], [130, 1.1, -14], [215, 2, 17], [70, .8, -38]].forEach(([x, vel, y]) => {
                m.drawImage(nuvem, Math.round((x + t * vel) % (MW + 40)) - OX - 35, y);
            });
            moinho(m, 26, 68, t * .45);
            moinho(m, -48, 67, t * .4 + 1);
            const vento = x => (!calmo && Math.sin(t * 1.3 + x * .11) > .8 ? 1 : 0);

            if (fase === 'passear') {
                const lista = [...mudas.filter(f => f.idade >= 0 && !f.some), ...recados.filter(r => r.idade >= 0)];
                lista.push({ y: julia.y + 7, julia: true }); // um pouquinho na frente, pra não sumir nas flores
                lista.sort((a, b) => a.y - b.y).forEach(f => {
                    if (f.julia) {
                        const quadro = julia.alvo ? 1 + Math.floor(t * 7) % 2 : 0;
                        R(m, julia.x - 7, julia.y - 1, 14, 2, 'rgba(60,40,70,.25)');
                        por(m, !julia.alvo && t % 4 > 3.85 ? piscando : andando[quadro], julia.x - 8, julia.y - 25);
                    } else tulipa(m, f.id, f.tam, f.x, f.y, Math.min(1, f.idade / .7), vento(f.x));
                });
                recados.forEach((r, k) => {
                    if (r.idade < .7 || r.aberto) return;
                    const topo = r.y - (r.tam === 'G' ? 37 : 27) + (calmo ? 0 : Math.round(Math.sin(t * 3 + k)));
                    por(m, envelope, r.x - 6, topo - 4);
                    [[-10, 1], [9, -5], [7, 7]].forEach(([dx, dy], i) => {
                        if ((Math.floor(t * 3) + i + k) % 3) return;
                        R(m, r.x + dx - 1, topo + dy, 3, 1, '#fffbe0');
                        R(m, r.x + dx, topo + dy - 1, 1, 3, '#fffbe0');
                    });
                });
                if (conversa === 'inicio') seta(m, julia.x, julia.y - 36, t);
            } else {
                let duas = relogioFinal < 5.2;
                infinito.forEach(f => {
                    if (!duas && f.y > 252) {
                        desenharDuas();
                        duas = true;
                    }
                    const p = Math.min(1, Math.max(0, (relogioFinal - f.atraso) / .7));
                    tulipa(m, f.id, f.tam, f.x, f.y, p, vento(f.x));
                });
            }
            borboleta(m, Math.round(70 + Math.sin(t * .5) * 52), Math.round(84 + Math.sin(t * 1.2) * 14), t, '#fff');
            borboleta(m, Math.round(90 + Math.sin(t * .4 + 2) * 58), Math.round(118 + Math.cos(t) * 16), t + .1, '#ff8fc0');
            coracoes.forEach(c => {
                if (c.t > 0) mapa(m, CORACAO, c.x + Math.sin(c.t * 5) * 2, c.y - c.t * 15, c.cor);
            });
            m.restore();
        }

        function desenharDuas() {
            const chega = calmo ? 1 : suave(Math.min(1, Math.max(0, (relogioFinal - 5.2) / 1.4)));
            const entrega = calmo ? 1 : suave(Math.min(1, Math.max(0, (relogioFinal - 7.6) / 1.2)));
            const respira = !calmo && Math.sin(t * 2) > 0 ? 1 : 0;
            const xd = 38 - Math.round(70 * (1 - chega)) + Math.round(3 * entrega);
            const pula = chega < 1 ? Math.floor(t * 6) % 2 : 0;
            por(m, bonecas.julia[entrega > .8 ? 1 : 0], 80, 194 + respira);
            por(m, bonecas.duda[entrega > .8 ? 1 : 0], xd, 194 + respira - pula);
            // o buquê sai das mãos da duda e fica com a júlia
            por(m, buque, xd + 4 + Math.round((84 - xd - 4) * entrega), 218 + respira - Math.round(Math.sin(entrega * Math.PI) * 6));
            const seg = (x, y, cor) => {
                R(m, x - 1, y - 1, 6, 6, INK);
                R(m, x, y, 4, 4, cor);
            };
            // uma mãozinha de cada lado do papel
            const maos = (x, cor) => [x + 5, x + 21].forEach(mx => seg(mx, 246 + respira, cor));
            if (entrega < .5) maos(xd + 4, DUDA.pele);
            else if (entrega === 1) maos(84, JULIA.pele);
        }

        function passo(dt) {
            if (!calmo) t += dt;
            [...mudas, ...recados].forEach(f => {
                if (f.idade >= 0) f.idade = calmo ? 9 : f.idade + dt;
            });
            if (fase === 'passear') andar(dt);
            coracoes = coracoes.filter(c => (c.t += dt) < 1.7);
            if (fase !== 'passear') relogioFinal = calmo ? 99 : relogioFinal + dt;
            const alvo = CAMERAS[camera];
            cam.forEach((v, i) => {
                const falta = alvo[i] - v;
                cam[i] = calmo || Math.abs(falta) < .6 ? alvo[i] : v + falta * Math.min(1, dt * 1.7);
            });
            desenharMundo();
            const lado = Math.round(cam[2]);
            ctx.drawImage(mundo, Math.round(cam[0]), Math.round(cam[1]), lado, Math.round(lado * MH / MW), 0, 0, MW, MH);
        }

        // ---------- passear ----------
        function andar(dt) {
            if (!julia.alvo) return;
            const { x, y } = julia;
            const dx = julia.alvo[0] - x;
            const dy = julia.alvo[1] - y;
            const d = Math.hypot(dx, dy);
            const passada = calmo ? d : Math.min(d, dt * 88);
            if (d > .5) {
                julia.x += dx / d * passada;
                julia.y += dy / d * passada;
            } else julia.alvo = null;
            brotar(x, y, julia.x, julia.y);
        }
        // Tudo que está perto do caminho que ela acabou de fazer começa a nascer.
        function brotar(x0, y0, x1, y1) {
            const longo = (x1 - x0) ** 2 + (y1 - y0) ** 2 || 1;
            const perto = (f, raio) => {
                const k = Math.max(0, Math.min(1, ((f.x - x0) * (x1 - x0) + (f.y - y0) * (y1 - y0)) / longo));
                return Math.hypot(f.x - x0 - (x1 - x0) * k, (f.y - y0 - (y1 - y0) * k) * 1.15) < raio;
            };
            mudas.forEach(f => {
                if (f.idade < 0 && perto(f, 15 + sorte(f.x + f.y) * 8)) f.idade = 0;
            });
            recados.forEach(r => {
                if (r.idade < 0 && perto(r, 22)) r.idade = 0;
            });
            if (conversa === 'inicio') {
                conversa = 'primeira';
                voz.dizer(save.lidas.length ? FALAS.dica : FALAS.primeira);
                if (!save.lidas.length) depois(() => {
                    if (conversa !== 'primeira') return;
                    conversa = 'dica';
                    voz.dizer(FALAS.dica);
                }, 4200);
            }
        }
        function contar(i) {
            conta.textContent = i === undefined ? `${save.lidas.length}/${TOTAL}` : `nº ${i + 1} · ${TULIPAS[i][0]}`;
        }
        function ler(i) {
            conversa = 'frase';
            contar(i);
            voz.dizer(TULIPAS[i][5]);
        }
        function abrir(r) {
            if (!r.aberto) {
                r.aberto = true;
                for (let k = 0; k < 4; k += 1) coracoes.push({ x: r.x - 10 + k * 5, y: r.y - 26, t: -k * .12, cor: k % 2 ? '#ff8fa8' : '#e5506b' });
                if (!save.lidas.includes(r.id)) {
                    save.lidas.push(r.id);
                    salvar();
                    mostrarColecao();
                }
                if (recados.filter(o => o.aberto).length >= Math.min(PRO_BUQUE, recados.length)) ver.hidden = false;
            }
            ler(r.id);
        }
        const noCampo = event => {
            const caixa = tela.getBoundingClientRect();
            return [(event.clientX - caixa.left) / caixa.width * 156, (event.clientY - caixa.top) / caixa.height * 180];
        };
        // O pé dela fica um pouquinho abaixo do dedo, pra ela não sumir debaixo dele.
        const irPara = (x, y) => {
            julia.alvo = [Math.max(7, Math.min(149, x)), Math.max(84, Math.min(177, y + 8))];
        };

        // ---------- coleção ----------
        const figurinhas = TULIPAS.map(([nome], i) => {
            const botao = document.createElement('button');
            const c = folha(19, 32, () => {});
            botao.type = 'button';
            botao.append(c);
            botao.addEventListener('click', () => {
                ler(i);
                rolar(jogo);
            });
            colecao.append(botao);
            return { botao, c, nome };
        });
        function mostrarColecao() {
            figurinhas.forEach(({ botao, c, nome }, i) => {
                const tem = save.lidas.includes(i);
                const estado = tem ? 'sim' : 'nao';
                if (botao.dataset.tem === estado) return;
                botao.dataset.tem = estado;
                botao.disabled = !tem;
                botao.setAttribute('aria-label', tem ? `ler de novo a tulipa ${i + 1}, ${nome}` : `tulipa ${i + 1}, ainda não encontrada`);
                const k = c.getContext('2d');
                k.globalCompositeOperation = 'source-over';
                k.clearRect(0, 0, 19, 32);
                tulipa(k, i, 'G', 9, 32, 1);
                if (!tem) {
                    k.globalCompositeOperation = 'source-in';
                    R(k, 0, 0, 19, 32, '#3a2f4c');
                }
            });
        }

        // ---------- final ----------
        function terminar() {
            if (fase !== 'passear') return;
            ver.hidden = true;
            fase = 'panorama';
            relogioFinal = 0;
            camera = 'longe';
            conta.textContent = '♡';
            cancelar();
            rolar(jogo);
            voz.dizer(FALAS.panorama);
            depois(() => {
                camera = 'perto';
                fase = 'buque';
                voz.dizer(FALAS.buque);
            }, 5200);
            depois(() => {
                for (let k = 0; k < 9; k += 1) coracoes.push({ x: 60 + k * 5, y: 196 + (k % 3) * 4, t: -k * .14, cor: k % 2 ? '#ff8fa8' : '#e5506b' });
            }, 9200);
            depois(() => {
                save.fim = true;
                salvar();
                mostrarFim();
                rolar(carta);
            }, 12500);
        }
        function mostrarFim() {
            fase = 'carta';
            carta.hidden = false;
            denovo.hidden = false;
            contar();
            voz.dizer(save.lidas.length < TOTAL ? FALAS.fim : FALAS.fimTudo);
        }
        function passear() {
            cancelar();
            coracoes = [];
            fase = 'passear';
            camera = 'jogo';
            conversa = 'inicio';
            julia.x = 78;
            julia.y = 132;
            julia.alvo = null;
            ver.hidden = true;
            denovo.hidden = true;
            esconderRecados();
            contar();
            voz.dizer(!save.lidas.length ? FALAS.inicio : save.lidas.length < TOTAL ? FALAS.voltou : FALAS.voltouTudo);
        }

        let dedo = null;
        terra.addEventListener('pointerdown', event => {
            if (fase !== 'passear') return;
            const [x, y] = noCampo(event);
            // tocou numa cartinha (ou na flor dela)? abre. senão, passeia.
            const tocada = recados.filter(r => r.idade >= .4)
                .map(r => [Math.hypot(r.x - x, (r.y - (r.tam === 'G' ? 27 : 20) - y) * .75), r])
                .filter(([d]) => d < 14).sort((a, b) => a[0] - b[0])[0];
            if (tocada) {
                abrir(tocada[1]);
                return;
            }
            dedo = event.pointerId;
            terra.setPointerCapture?.(dedo);
            irPara(x, y);
        });
        terra.addEventListener('pointermove', event => {
            if (event.pointerId === dedo && fase === 'passear') irPara(...noCampo(event));
        });
        ['pointerup', 'pointercancel'].forEach(tipo => terra.addEventListener(tipo, () => {
            dedo = null;
        }));
        terra.addEventListener('contextmenu', event => event.preventDefault());
        // teclado e leitor de tela: setas passeiam, enter abre o próximo recadinho
        terra.addEventListener('keydown', event => {
            const lado = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
            if (!lado || fase !== 'passear') return;
            event.preventDefault();
            irPara(julia.x + lado[0] * 16, julia.y - 8 + lado[1] * 16);
        });
        terra.addEventListener('click', event => {
            if (event.detail !== 0 || fase !== 'passear') return;
            const r = recados.find(o => !o.aberto);
            if (!r) return;
            r.idade = Math.max(0, r.idade);
            abrir(r);
        });
        document.getElementById('campo-caixa').addEventListener('click', () => voz.completar());
        ver.addEventListener('click', terminar);
        denovo.addEventListener('click', () => {
            passear();
            rolar(jogo);
        });

        mostrarColecao();
        carta.hidden = !save.fim;
        passear();
        animar(tela, passo);
    }

    // =====================================================
    // 3. O CONVITE (entry de 26.12)
    // =====================================================
    function iniciarConvite() {
        const tela = document.getElementById('convite-tela-2612');
        if (!tela) return;
        const W = 156;
        const H = 96;
        const ctx = tela.getContext('2d');
        const fundo = folha(W, H, c => {
            ceu(c, W, 62);
            bola(c, 124, 20, 8, '#fffbe6');
            morros(c, W, 66);
            R(c, 0, 64, W, 32, '#8fd07c');
            R(c, 0, 82, W, 14, '#9a6650');
            R(c, 0, 82, W, 1, '#b98368');
            for (let i = 0; i < 40; i += 1) R(c, sorte(i) * W, 66 + sorte(i + 70) * 14, 1, 2, '#6fb565');
            for (let i = 0; i < 30; i += 1) R(c, sorte(i + 9) * W, 85 + sorte(i + 80) * 10, 2, 1, '#7d4f42');
        });
        let t = 0;
        animar(tela, dt => {
            if (!calmo) t += dt;
            ctx.drawImage(fundo, 0, 0);
            ctx.drawImage(nuvem, Math.round((t * 2 + 40) % (W + 40)) - 35, 10);
            moinho(ctx, 26, 72, t * .45);
            // uma tulipa só, por enquanto
            tulipa(ctx, 14, 'G', 78, 88, 1, !calmo && Math.sin(t * 1.4) > .6 ? 1 : 0);
            borboleta(ctx, Math.round(94 + Math.sin(t * .8) * 16), Math.round(50 + Math.sin(t * 1.7) * 6), t, '#fff');
        });
    }

    function iniciar() {
        iniciarJardim();
        iniciarCampo();
        iniciarConvite();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
    else iniciar();
})();
