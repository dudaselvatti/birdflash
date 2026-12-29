// =========================================================
// BIRDFLASH · O JARDIM DA JÚLIA
// Tudo em pixel art, desenhado no canvas.
//   1. jardim (abre pelo card da home): a julinha anda até um dos três caminhos
//   2. campo: ela passeia e as tulipas brotam pelo caminho; as que têm
//      envelope guardam uma frase, e a cartinha vem no fim
//   3. floricultura: ela monta um buquê, e cada planta quer dizer uma coisa
//   4. canteiro: nasce uma tulipa com recadinho por dia, a partir de INICIO
//   5. convite: a entry de 26.12, que leva até o jardim
// Os textos ficam todos aqui em cima: FALAS, TULIPAS, FLORES, MATINHOS e DIAS.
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
        floricultura: 'a florista já tá te esperando.',
        canteiro: 'vem ver o que nasceu hoje.',
        inicio: 'tu me contou que nunca ganhou uma flor. então passa o dedo pelo campo e vai andando, que eu planto por onde tu passar.',
        primeira: 'olha. a tua primeira flor. e a segunda. e a terceira. eu não consegui parar numa só.',
        dica: 'as que têm cartinha guardam um recadinho meu. abre as que tu quiser.',
        voltou: 'que bom que tu voltou. passeia de novo, que ainda tem recadinho escondido.',
        voltouTudo: 'tu já achou todos os recadinhos. mas as flores continuam nascendo pra ti.',
        panorama: 'tu nunca tinha ganhado uma flor. agora tu tem um campo inteiro.',
        buque: 'e eu vim te entregar mais umas, porque uma só nunca ia ser suficiente.',
        flori: 'oi, moça bonita. hoje é tudo por conta da casa. escolhe o que tu quiser, que eu vou te contando o que cada flor quer dizer.',
        cheio: 'esse buquê já tá quase do teu tamanho. bora embrulhar?',
        matinhoCheio: 'já tem matinho pra dar volume até demais. agora bota umas flores.',
        vazio: 'ainda não tem nada aqui. qual vai ser a primeira?',
        surpresa: 'como tu ainda não sabe a tua favorita, eu juntei um pouquinho de tudo.',
        entrega: 'prontinho. é teu. e tem um cartão e um ingresso aqui embaixo.',
        diaNovo: 'nasceu flor nova hoje. toca na que tá com cartinha.',
        diaLido: 'a de hoje tu já abriu. amanhã nasce outra.',
        diaBroto: 'essa aqui ainda tá dormindo. cada dia acorda uma.',
        diaTudo: 'o canteiro floresceu inteirinho. e ele é todo teu.',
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

    // O que cada planta quer dizer: [artigo e nome, significado]
    const TULIPA_QUER = [
        'eu te daria um campo inteiro.',
        'a tua primeira flor vai ser sempre minha.',
        'mais uma, só porque eu quis.',
        'se tu gosta, eu trago todas.'
    ];
    const FLORES = {
        lirio: ['o lírio', 'eu te desafio a me amar.'],
        rosa: ['a rosa', 'eu sei que é clichê. eu te amo mesmo assim.'],
        girassol: ['o girassol', 'eu viro pro teu lado sem nem perceber.'],
        margarida: ['a margarida', 'nem precisa tirar as pétalas. é bem me quer.'],
        peonia: ['a peônia', 'pode se abrir no teu tempo. eu espero.'],
        hortensia: ['a hortênsia', 'eu te quero em todas as tuas cores.'],
        lavanda: ['a lavanda', 'deita aqui e descansa em mim.'],
        iris: ['a íris', 'eu te acharia em qualquer universo.'],
        papoula: ['a papoula', 'eu sonho contigo até acordada.'],
        cravo: ['o cravo', 'não briguei com rosa nenhuma. só quero dengo.']
    };
    const MATINHOS = {
        eucalipto: ['o eucalipto', 'respira fundo. eu tô aqui.'],
        samambaia: ['a samambaia', 'um dia vai ter uma dessas na nossa sala.'],
        mosquitinho: ['o mosquitinho', 'eu amo até as tuas coisinhas mais pequenininhas.'],
        ruscus: ['o ruscus', 'eu te seguro firme.'],
        hera: ['a hera', 'grudei e não largo mais.']
    };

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
    // Um recadinho por dia: o primeiro é o de INICIO. Pra durar mais, é só escrever
    // mais linhas (o canteiro mostra as 30 mais recentes).
    const INICIO = [2026, 11, 26]; // ano, mês (janeiro é 0), dia
    const DIAS = [
        'te daria um jardim inteiro, mas gosto da ideia de passar a vida te trazendo flores, uma de cada vez.',
        'hoje é dia de amanhecer na colheita. quando ele chegar, eu quero ouvir todos os teus surtos.',
        'se cada vez que eu pensasse em você nascesse uma flor, o mundo inteiro seria um jardim.',
        'quero te dar flores em dias comuns, só para te lembrar que amar você é sempre uma ocasião especial.',
        'ainda que eu te desse todas as flores do mundo, seria pouco diante de tudo que você faz florescer em mim.',
        'último dia do ano. e a melhor coisa dele foi tu.',
        'a primeira flor do ano. quero todas as próximas contigo.',
        'quero conhecer todas as suas primaveras e te amar também durante todos os seus invernos.',
        'que minhas mãos nunca se esqueçam de te oferecer flores e meus olhos nunca se esqueçam de admirar as suas.',
        'amanhã é dia 5. eu já tô boba desde hoje.',
        'cinco meses oficialmente tua. e eu escolheria tudo de novo.',
        'quero que você receba flores tantas vezes que nunca precise de uma ocasião para esperá-las.',
        'enquanto houver flores no mundo, haverá alguma que eu queira levar até você.',
        'essa flor não sabe fazer nada. ela só gosta muito de ti.',
        'metade do canteiro já floresceu. e eu ainda tenho muita flor pra te dar.',
        'eu continuo detestando caribe de banana. e continuo comprando 700 pra ti.',
        'o nightwing tem os bastões. tu tem a mim. acho que tu saiu ganhando.',
        'vai dormir cedinho hoje, tá? a gente se encontra no sonho.',
        'um dia eu te entrego uma dessas de verdade, na tua mão.',
        'a buffy salvou o mundo um monte de vezes. tu só precisa passar pelo dia de hoje.',
        'na nossa casa vai ter flor na mesa e ar-condicionado no 17.',
        'se tu tá lendo isso, eu tô com saudade. funciona em qualquer horário.',
        'que a sorte esteja sempre a teu favor. em todos os distritos.',
        'eu tenho orgulho de ti. até nos dias em que tu só conseguiu levantar.',
        'não precisa responder rápido. (talvez eu faça um draminha.)',
        'são paulo já tá te esperando. eu também, só que mais.',
        'eu gosto do teu jeito de gostar das coisas.',
        'qualquer lugar contigo dentro vira o meu favorito.',
        'essa é quase a última. mas tu sabe que eu não sei parar numa só.',
        'trinta flores. e eu ainda te daria mais trinta. e mais trinta depois.'
    ];
    // Quantas já nasceram, pelo dia no relógio de quem está olhando.
    function nasceram() {
        const agora = new Date();
        const dia = Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate()) - Date.UTC(...INICIO);
        return Math.max(1, Math.min(DIAS.length, Math.round(dia / 864e5) + 1));
    }
    const dataDe = i => {
        const d = new Date(Date.UTC(...INICIO) + i * 864e5);
        return `${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
    };
    const tulipaDoDia = i => (i * 7 + 14) % TOTAL;

    const ehTulipa = id => /^t\d+$/.test(id) && Number(id.slice(1)) < TOTAL;
    const ehPlanta = id => typeof id === 'string' && (ehTulipa(id) || Object.hasOwn(FLORES, id) || Object.hasOwn(MATINHOS, id));
    function lerSave() {
        try {
            const s = JSON.parse(localStorage.getItem(SAVE) || 'null') || {};
            const lidas = Array.isArray(s.lidas) ? s.lidas : [];
            return {
                lidas: lidas.filter((n, i) => Number.isInteger(n) && n >= 0 && n < TOTAL && lidas.indexOf(n) === i),
                fim: Boolean(s.fim),
                buque: (Array.isArray(s.buque) ? s.buque : []).filter(ehPlanta),
                dias: (Array.isArray(s.dias) ? s.dias : []).filter(n => Number.isInteger(n) && n >= 0 && n < DIAS.length)
            };
        } catch (e) {
            return { lidas: [], fim: false, buque: [], dias: [] };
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

    // 15 quadros por segundo (ou fps), só enquanto a tela está visível.
    function animar(tela, passo, fps = 15) {
        let quadro = 0;
        let antes = 0;
        const rodar = agora => {
            quadro = requestAnimationFrame(rodar);
            const dt = (agora - antes) / 1000;
            if (dt < 1 / fps) return;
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
    const rolar = alvo => alvo?.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' });

    // =====================================================
    // 1. O JARDIM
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
            // canteiro: uma por dia
            for (let i = 0; i < 30; i += 1) {
                const x = 122 + (i % 10) * 5.4;
                const y = 91 + Math.floor(i / 10) * 5;
                if (i < Math.min(30, nasceram())) tulipa(ctx, tulipaDoDia(i), 'P', x, y);
                else R(ctx, x, y - 2, 1, 2, '#7ccb6e');
            }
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
            julia.ao = () => setTimeout(() => {
                // se ela já saiu do jardim, ninguém puxa de volta
                if (!document.getElementById('jardim-view').classList.contains('active')) return;
                abrirVista(nome);
                window.scrollTo(0, 0);
                julia.x = 90;
                julia.y = 124;
                voz.dizer(FALAS.jardimVolta);
            }, 350);
        }));

        voz.dizer(save.lidas.length ? FALAS.jardimVolta : FALAS.jardim);
        animar(tela, desenhar);

        document.querySelectorAll('[data-ir-jardim]').forEach(botao => botao.addEventListener('click', () => {
            abrirVista('jardim');
            window.scrollTo(0, 0);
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
    // 3. A FLORICULTURA
    // =====================================================
    // Flores redondas: n pétalas, raio R, e cor(r, meio da pétala, ângulo).
    function radial(n, raio, fundo, cor, giro = 0) {
        return sprite(15, 15, c => {
            for (let y = 0; y < 15; y += 1) for (let x = 0; x < 15; x += 1) {
                const r = Math.hypot(x - 7, y - 7);
                const a = Math.atan2(y - 7, x - 7) + giro;
                const petala = Math.abs(Math.cos(a * n / 2));
                if (r <= raio * (fundo + (1 - fundo) * petala)) R(c, x, y, 1, 1, cor(r, petala, a, x, y));
            }
        }, '#4a1f45');
    }
    const espiral = (claro, medio, escuro) => (r, p, a) => {
        const k = Math.sin(r * 2.1 + a);
        return r < 1.2 ? escuro : k > .45 ? claro : k > -.5 ? medio : escuro;
    };
    const DESENHOS = {
        lirio: () => radial(6, 7.6, .28, (r, p) => (r < 1.6 ? '#b8d98a' : r > 2.4 && r < 3.6 && p > .97 ? '#e8843c' : p > .9 ? '#ff9fc0' : '#fff2f6'), Math.PI / 6),
        rosa: () => radial(5, 6.8, .88, espiral('#ff6a7d', '#dc2f4c', '#a51c3a')),
        girassol: () => radial(12, 7.6, .7, (r, p, a, x, y) => (r < 3.6 ? ((x + y) % 2 ? '#6b3d24' : '#8d5530') : p > .7 ? '#ffd02e' : '#f0a51f')),
        margarida: () => radial(10, 6.9, .62, (r, p) => (r < 2.3 ? '#ffc933' : p > .5 ? '#ffffff' : '#dcd6ee')),
        peonia: () => radial(9, 7.5, .86, espiral('#ffd3e2', '#ff9dbf', '#e8709c')),
        hortensia: () => radial(9, 7.5, .9, (r, p, a, x, y) => (x % 3 === 1 && y % 3 === 1 ? '#fffbe6' : ['#7fa2f0', '#9b8ff0', '#b79af2', '#8fb8f7'][(Math.floor(x / 3) + Math.floor(y / 3) * 2) % 4])),
        iris: () => radial(6, 7.6, .4, (r, p) => (r < 4.6 && p > .95 ? '#ffd34d' : p > .7 ? '#8a5fd6' : '#6440b0'), Math.PI / 6),
        papoula: () => radial(4, 7, .8, (r, p, a, x, y) => (r < 1.5 ? '#a9c46a' : r < 2.8 ? '#33203f' : p > .6 ? '#ff5a3c' : '#d93a2b'), Math.PI / 4),
        cravo: () => radial(13, 7.3, .78, (r, p, a) => (Math.sin(r * 2.6) > 0 ? '#ffb3a0' : Math.sin(a * 7) > 0 ? '#ff8b7a' : '#ec6a62')),
        lavanda: () => sprite(15, 19, c => {
            [[7, 0], [6, 2], [8, 3], [6, 5], [8, 6], [5, 8], [7, 9], [9, 9], [6, 12], [8, 12]].forEach(([x, y], i) => {
                R(c, x - 1, y, 3, 3, i % 2 ? '#9a78e0' : '#b79af2');
                R(c, x, y, 1, 1, '#dccbff');
            });
            R(c, 7, 15, 1, 4, '#5fb565');
        }, '#4a2f78'),
        eucalipto: () => sprite(15, 38, c => {
            R(c, 7, 2, 1, 36, '#6f9a86');
            for (let y = 2; y < 32; y += 6) {
                const r = y < 6 ? 1 : 2;
                bola(c, 7 - r - 1, y + 1, r, '#9cc9b4');
                bola(c, 7 + r + 1, y + 3, r, '#84b8a2');
                R(c, 7 - r - 2, y, 1, 1, '#d2ecdf');
            }
        }, '#2f5a50'),
        samambaia: () => sprite(15, 38, c => {
            for (let y = 1; y < 34; y += 2) {
                const w = Math.min(7, 1 + Math.floor(y / 3.2));
                for (let i = 1; i <= w; i += 1) [-1, 1].forEach(l => R(c, 7 + l * i, y + Math.floor(i / 2.5), 1, 1, i > w - 2 ? '#a5dd7a' : '#6cbb58'));
            }
            R(c, 7, 0, 1, 38, '#4a9148');
        }, '#2a6338'),
        mosquitinho: () => sprite(17, 38, c => {
            R(c, 8, 10, 1, 28, '#7fb27a');
            [[3, 9], [13, 7], [5, 3], [11, 2], [8, 6], [1, 14], [15, 13], [8, 0], [4, 16], [12, 17]].forEach(([x, y]) => {
                const passos = 12;
                for (let i = 0; i <= passos; i += 1) R(c, 8 + (x - 8) * (1 - i / passos), y + (24 - y) * i / passos, 1, 1, '#7fb27a');
            });
            [[3, 9], [13, 7], [5, 3], [11, 2], [8, 6], [1, 14], [15, 13], [8, 0], [4, 16], [12, 17]].forEach(([x, y]) => {
                R(c, x - 1, y, 3, 1, '#fff');
                R(c, x, y - (y ? 1 : 0), 1, 3, '#fff');
                R(c, x, y, 1, 1, '#ffe9a8');
            });
        }, '#6d7fa0'),
        ruscus: () => sprite(15, 38, c => {
            for (let y = 1; y < 32; y += 5) [-1, 1].forEach(l => {
                [[1, 3, 2], [2, 1, 4], [3, 0, 4], [4, -1, 3], [5, -2, 2]].forEach(([x, dy, k]) => R(c, 7 + l * x, y + dy + (l > 0 ? 2 : 0) + 1, 1, k, x === 3 ? '#5fb06a' : '#3f8f55'));
            });
            R(c, 7, 0, 1, 38, '#2f7548');
        }, '#1c4a38'),
        hera: () => sprite(17, 38, c => {
            for (let y = 3; y < 38; y += 1) R(c, 8 + Math.round(Math.sin(y / 4) * 2), y, 1, 1, '#4a9148');
            for (let y = 0, i = 0; y < 30; y += 5, i += 1) mapa(c, ['xx.xx', 'xxxxx', '.xxx.', '..x..'], i % 2 ? 10 : 2, y + 1, i % 3 ? '#58b06a' : '#8fd07c');
        }, '#24593a')
    };
    function planta(id) {
        if (ehTulipa(id)) return cabeca(Number(id.slice(1)), 'G');
        return cache[`flori${id}`] || (cache[`flori${id}`] = DESENHOS[id]());
    }
    const LUGAR_FLOR = [[0, -8], [-13, -10], [13, -11], [-7, -21], [7, -22], [-20, -20], [20, -21], [0, -33], [-14, -32], [14, -33], [-25, -31], [25, -32]];
    const LUGAR_MATO = [[-16, -.38], [16, .38], [0, 0], [-24, -.62], [24, .62], [-8, -.2], [8, .2]];
    // (x, y) é a boca do papel; o embrulho desce daí.
    function desenharBuque(c, ids, x, y, embrulhado) {
        ids.filter(id => MATINHOS[id]).forEach((id, i) => {
            const [dx, giro] = LUGAR_MATO[i];
            const s = planta(id);
            c.save();
            c.imageSmoothingEnabled = false;
            c.translate(x + Math.round(dx * .5), y + 6);
            c.rotate(giro);
            c.drawImage(s, -Math.floor(s.width / 2), -s.height - 12);
            c.restore();
        });
        const flores = ids.filter(id => !MATINHOS[id]).map((id, i) => ({ id, x: LUGAR_FLOR[i][0], y: LUGAR_FLOR[i][1] }));
        flores.forEach(f => {
            for (let k = 0; k <= 20; k += 1) R(c, x + f.x * (1 - k / 20), y + f.y + (4 - f.y) * k / 20, 1, 1, '#4fa35c');
        });
        flores.sort((a, b) => a.y - b.y).forEach(f => {
            const s = planta(f.id);
            c.drawImage(s, x + f.x - Math.floor(s.width / 2), y + f.y - Math.floor(s.height / 2) - (f.id === 'lavanda' ? 4 : 0));
        });
        for (let k = 0; k < 27; k += 1) {
            const w = 37 - Math.floor(k * .95);
            const px = x - Math.floor(w / 2);
            R(c, px - 1, y + k, w + 2, 1, INK);
            R(c, px, y + k, w, 1, embrulhado ? '#ffd9e2' : '#fff3e0');
            R(c, px + w - 5, y + k, 4, 1, embrulhado ? '#f5b3c4' : '#e8d3b8');
        }
        R(c, x - 19, y - 1, 39, 1, INK);
        R(c, x - 6, y + 27, 13, 1, INK);
        if (embrulhado) {
            R(c, x - 14, y + 11, 27, 3, '#e5506b');
            mapa(c, ['xxx...xxx', 'xxxx.xxxx', '.xxxxxxx.', '..xx.xx..', '.xx...xx.'], x - 4, y + 10, '#c93a57');
        } else mapa(c, CORACAO, x - 3, y + 9, '#e5506b');
    }

    function iniciarFloricultura() {
        const root = document.getElementById('flori');
        const tela = document.getElementById('flori-tela');
        if (!root || !tela) return;
        const W = 156;
        const H = 150;
        const MAX_FLOR = LUGAR_FLOR.length;
        const MAX_MATO = LUGAR_MATO.length;
        const ctx = tela.getContext('2d');
        const pegar = id => document.getElementById(`flori-${id}`);
        const voz = criarFala(pegar('fala'), pegar('leitor'));
        const pronto = pegar('pronto');
        const baldes = pegar('baldes');
        const florista = [false, true].map(calma => boneca({ ...DUDA, estampa: c => {
            R(c, 13, 29, 2, 6, '#4f9a72');
            R(c, 23, 29, 2, 6, '#4f9a72');
            R(c, 13, 34, 12, 14, '#4f9a72');
            R(c, 13, 34, 12, 1, '#7cc79c');
            mapa(c, CORACAO, 15, 37, '#ffd0dc');
        } }, calma));
        const julia = boneca(JULIA, true);

        const loja = folha(W, H, c => {
            R(c, 0, 0, W, H, '#ffdfd8');
            for (let x = 0; x < W; x += 12) R(c, x, 0, 6, H, '#ffd2ce');
            // janelinha
            R(c, 7, 13, 44, 40, INK);
            R(c, 8, 14, 42, 38, '#fff');
            c.save();
            c.beginPath();
            c.rect(10, 16, 38, 34);
            c.clip();
            c.translate(10, 16);
            ceu(c, 38, 28);
            morros(c, 38, 28);
            R(c, 0, 27, 38, 10, '#8fd07c');
            for (let i = 0; i < 12; i += 1) c.drawImage(cabeca(i * 2, 'P'), -2 + (i % 6) * 7, 25 + Math.floor(i / 6) * 5);
            c.restore();
            R(c, 28, 16, 2, 34, '#fff');
            R(c, 5, 52, 48, 4, INK);
            R(c, 6, 53, 46, 2, '#fff');
            // prateleiras com baldes
            const CORES = ['#6fa8d8', '#e8a54c', '#8a78c8', '#e58aa2', '#6fb58a'];
            [[60, 34], [60, 66]].forEach(([x, y], l) => {
                for (let i = 0; i < 5; i += 1) {
                    const bx = x + 3 + i * 18;
                    [[0, -3], [6, -6], [11, -2]].forEach(([dx, dy], k) => c.drawImage(cabeca((l * 11 + i * 4 + k * 7) % TOTAL, 'M'), bx + dx - 4, y - 18 + dy));
                    R(c, bx - 1, y - 9, 14, 10, INK);
                    R(c, bx, y - 8, 12, 9, CORES[(i + l * 2) % 5]);
                    R(c, bx, y - 8, 12, 2, misturar(CORES[(i + l * 2) % 5], '#ffffff', .45));
                }
                R(c, x - 1, y, 96, 5, INK);
                R(c, x, y + 1, 95, 3, '#c98660');
            });
            // chão
            R(c, 0, 118, W, 32, '#c98660');
            for (let y = 124; y < H; y += 8) R(c, 0, y, W, 1, '#a8684a');
        });
        const balcao = folha(W, 40, c => {
            R(c, 0, 0, W, 40, INK);
            R(c, 0, 1, W, 5, '#fff3e0');
            R(c, 0, 5, W, 1, '#e2c4ac');
            R(c, 0, 7, W, 33, '#e58aa2');
            for (let x = 4; x < W; x += 19) R(c, x, 11, 15, 25, '#f3a5b8');
        });

        let ids = [...save.buque];
        let entregue = ids.length > 0;
        let t = 0;
        let pulo = 0;
        let chegada = 9;
        let coracoes = [];
        let timers = [];

        function desenhar(dt) {
            if (!calmo) t += dt;
            pulo = Math.max(0, pulo - dt * 5);
            chegada += dt;
            coracoes = coracoes.filter(c => (c.t += dt) < 1.7);
            const respira = !calmo && Math.sin(t * 2) > 0 ? 1 : 0;
            ctx.drawImage(loja, 0, 0);
            if (!entregue) {
                por(ctx, florista[t % 4.2 > 4.05 ? 1 : 0], 14, 72 + respira);
                ctx.drawImage(balcao, 0, 122);
                desenharBuque(ctx, ids, 102, 97 - Math.round(Math.sin(pulo * Math.PI) * 3), false);
            } else {
                const f = calmo ? 1 : suave(Math.min(1, chegada / 1.2));
                R(ctx, 12, 143, 34, 3, 'rgba(60,30,50,.25)');
                R(ctx, 112, 143, 34, 3, 'rgba(60,30,50,.25)');
                por(ctx, florista[1], 10, 86 + respira);
                por(ctx, julia, 110 + Math.round(50 * (1 - f)), 86 + respira);
                desenharBuque(ctx, ids, 78, 112 + respira, true);
            }
            coracoes.forEach(c => {
                if (c.t > 0) mapa(ctx, CORACAO, c.x + Math.sin(c.t * 5) * 2, c.y - c.t * 18, c.cor);
            });
        }

        const contarDe = lista => ids.filter(id => Object.hasOwn(lista, id)).length;
        const matos = () => contarDe(MATINHOS);
        const flores = () => ids.length - matos();
        const querTulipa = n => TULIPA_QUER[n % TULIPA_QUER.length];
        function atualizar() {
            pegar('conta').textContent = entregue ? '♡' : ids.length === 1 ? '1 plantinha' : `${ids.length} plantinhas`;
            pronto.hidden = entregue || flores() < 3;
            pegar('balcao').hidden = entregue;
            pegar('entrega').hidden = !entregue;
        }
        function colocar(id) {
            const mato = Object.hasOwn(MATINHOS, id);
            if (mato ? matos() >= MAX_MATO : flores() >= MAX_FLOR) {
                voz.dizer(mato && flores() < MAX_FLOR ? FALAS.matinhoCheio : FALAS.cheio);
                return;
            }
            const tulipas = ids.filter(ehTulipa).length;
            ids.push(id);
            pulo = calmo ? 0 : 1;
            const [nome, quer] = ehTulipa(id) ? [tulipas ? 'essa tulipa' : 'a tulipa', querTulipa(tulipas)] : FLORES[id] || MATINHOS[id];
            voz.dizer(`${nome} quer dizer: ${quer}`);
            atualizar();
        }
        function escreverCartao() {
            const linhas = [];
            let tulipas = 0;
            ids.forEach(id => {
                const [nome, quer] = ehTulipa(id) ? ['a tulipa', querTulipa(tulipas++)] : FLORES[id] || MATINHOS[id];
                if (!linhas.some(l => l[1] === quer)) linhas.push([nome, quer]);
            });
            pegar('significados').replaceChildren(...linhas.map(([nome, quer]) => {
                const li = document.createElement('li');
                const forte = document.createElement('strong');
                forte.textContent = nome;
                li.append(forte, quer);
                return li;
            }));
        }
        function entregar() {
            entregue = true;
            chegada = 0;
            save.buque = [...ids];
            salvar();
            escreverCartao();
            atualizar();
            voz.dizer(FALAS.entrega);
            for (let k = 0; k < 10; k += 1) coracoes.push({ x: 50 + k * 6, y: 70 + (k % 3) * 5, t: -.8 - k * .12, cor: k % 2 ? '#ff8fa8' : '#e5506b' });
            rolar(pegar('jogo'));
            timers.push(setTimeout(() => rolar(pegar('cartao')), 4800));
        }
        function surpresa() {
            const sortear = (lista, n) => lista.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).slice(0, n).map(v => v[1]);
            const tulipas = sortear(TULIPAS.map((_, i) => `t${i}`), 4);
            const outras = sortear(Object.keys(FLORES).filter(id => id !== 'lirio'), 4);
            ids = [...sortear([...tulipas, ...outras, 'lirio'], 9), ...sortear(Object.keys(MATINHOS), 5)];
            pulo = calmo ? 0 : 1;
            voz.dizer(FALAS.surpresa);
            atualizar();
        }

        const ABAS = { tulipas: TULIPAS.map((_, i) => `t${i}`), flores: Object.keys(FLORES), matinhos: Object.keys(MATINHOS) };
        const abas = [...root.querySelectorAll('[data-flori-aba]')];
        function mostrarAba(nome) {
            abas.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.floriAba === nome)));
            baldes.dataset.aba = nome;
            baldes.replaceChildren(...ABAS[nome].map(id => {
                const botao = document.createElement('button');
                const s = planta(id);
                const c = folha(19, nome === 'matinhos' ? 40 : 21, k => k.drawImage(s, Math.floor((19 - s.width) / 2), Math.floor(((nome === 'matinhos' ? 40 : 21) - s.height) / 2)));
                const rotulo = ehTulipa(id) ? TULIPAS[Number(id.slice(1))][0] : (FLORES[id] || MATINHOS[id])[0].slice(2);
                botao.type = 'button';
                botao.append(c);
                if (ehTulipa(id)) botao.setAttribute('aria-label', `tulipa ${rotulo}`);
                else botao.append(Object.assign(document.createElement('span'), { textContent: rotulo }));
                botao.addEventListener('click', () => colocar(id));
                return botao;
            }));
        }
        abas.forEach(b => b.addEventListener('click', () => mostrarAba(b.dataset.floriAba)));
        pegar('tirar').addEventListener('click', () => {
            if (!ids.length) voz.dizer(FALAS.vazio);
            ids.pop();
            atualizar();
        });
        pegar('surpresa').addEventListener('click', surpresa);
        pegar('caixa').addEventListener('click', () => voz.completar());
        pronto.addEventListener('click', entregar);
        pegar('denovo').addEventListener('click', () => {
            timers.forEach(clearTimeout);
            timers = [];
            ids = [];
            entregue = false;
            coracoes = [];
            atualizar();
            voz.dizer(FALAS.flori);
            rolar(pegar('jogo'));
        });

        mostrarAba('tulipas');
        if (entregue) escreverCartao();
        atualizar();
        voz.dizer(entregue ? FALAS.entrega : FALAS.flori);
        animar(tela, desenhar);
    }

    // =====================================================
    // 4. O CANTEIRO
    // =====================================================
    function iniciarCanteiro() {
        const tela = document.getElementById('canteiro-tela');
        if (!tela) return;
        const W = 156;
        const H = 164;
        const ctx = tela.getContext('2d');
        const pegar = id => document.getElementById(`canteiro-${id}`);
        const voz = criarFala(pegar('fala'), pegar('leitor'));
        const grade = pegar('dias');
        const POR_LINHA = 6;
        const primeiro = Math.max(0, nasceram() - 30);
        const vagas = Array.from({ length: 30 }, (_, k) => ({
            i: primeiro + k, x: 20 + (k % POR_LINHA) * 23, y: 89 + Math.floor(k / POR_LINHA) * 17
        }));
        const envelope = sprite(9, 7, c => {
            R(c, 0, 0, 9, 7, '#fff8ec');
            R(c, 1, 1, 1, 1, '#d9b9a8');
            R(c, 7, 1, 1, 1, '#d9b9a8');
            mapa(c, ['x.x', 'xxx', '.x.'], 3, 2, '#e5506b');
        });
        const jardineira = [miniJulia(0, false), miniJulia(0, true)];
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
            ceu(c, W, 56);
            bola(c, 30, 20, 9, '#fff3c4');
            bola(c, 30, 20, 7, '#fffbe6');
            morros(c, W, 58);
            R(c, 0, 56, W, H - 56, '#8fd07c');
            for (let i = 0; i < 70; i += 1) R(c, sorte(i) * W, 58 + sorte(i + 70) * 104, 1, 2, '#6fb565');
            // cerquinha
            R(c, 0, 53, W, 3, INK);
            R(c, 0, 54, W, 2, '#fff');
            for (let x = 2; x < W; x += 9) {
                R(c, x, 47, 6, 17, INK);
                R(c, x + 1, 46, 4, 1, INK);
                R(c, x + 1, 47, 4, 16, '#fff');
                R(c, x + 4, 47, 1, 16, '#d5c7dc');
            }
            // caixote de terra
            R(c, 4, 72, 148, 90, INK);
            R(c, 5, 73, 146, 88, '#c98660');
            R(c, 5, 73, 146, 2, '#e2ab84');
            R(c, 9, 77, 138, 79, '#8a5a48');
            for (let y = 81; y < 156; y += 17) {
                R(c, 9, y + 3, 138, 7, '#9a6650');
                for (let x = 11; x < 145; x += 6) R(c, x + sorte(x + y) * 4, y + 5 + sorte(x * y) * 4, 2, 1, '#7d4f42');
            }
        });
        let total = 0;
        let t = 0;
        let coracoes = [];

        function abrir(i) {
            pegar('conta').textContent = dataDe(i);
            voz.dizer(DIAS[i]);
            if (save.dias.includes(i)) return;
            save.dias.push(i);
            salvar();
            const v = vagas.find(o => o.i === i);
            if (v) for (let k = 0; k < 4; k += 1) coracoes.push({ x: v.x - 10 + k * 5, y: v.y - 20, t: -k * .12, cor: k % 2 ? '#ff8fa8' : '#e5506b' });
        }
        // Roda ao abrir e quando o dia vira com a página aberta.
        function amanhecer() {
            total = nasceram();
            grade.replaceChildren(...Array.from({ length: total }, (_, k) => total - 1 - k).map(i => {
                const botao = document.createElement('button');
                const s = cabeca(tulipaDoDia(i), 'G');
                botao.type = 'button';
                botao.append(folha(19, 21, c => c.drawImage(s, 2, 2)), Object.assign(document.createElement('span'), { textContent: dataDe(i) }));
                botao.setAttribute('aria-label', `recadinho de ${dataDe(i)}`);
                botao.addEventListener('click', () => {
                    abrir(i);
                    rolar(pegar('jogo'));
                });
                return botao;
            }));
            pegar('conta').textContent = `${total}/${DIAS.length}`;
            const lida = save.dias.includes(total - 1);
            voz.dizer(!lida ? FALAS.diaNovo : total === DIAS.length ? FALAS.diaTudo : FALAS.diaLido);
        }

        function desenhar(dt) {
            if (nasceram() !== total) amanhecer();
            if (!calmo) t += dt;
            coracoes = coracoes.filter(c => (c.t += dt) < 1.7);
            ctx.drawImage(fundo, 0, 0);
            ctx.drawImage(nuvem, Math.round((t * 2 + 90) % (W + 40)) - 35, 8);
            por(ctx, jardineira[t % 4 > 3.85 ? 1 : 0], 118, 47);
            por(ctx, regador, 137, 62);
            vagas.forEach(v => {
                if (v.i < total) tulipa(ctx, tulipaDoDia(v.i), 'M', v.x, v.y, 1, !calmo && Math.sin(t * 1.3 + v.x * .2) > .8 ? 1 : 0);
                else if (v.i < DIAS.length) {
                    R(ctx, v.x, v.y - 5, 1, 5, '#5fb565');
                    R(ctx, v.x - 2, v.y - 6, 2, 2, '#7ccb6e');
                    R(ctx, v.x + 1, v.y - 7, 2, 2, '#a5dd7a');
                }
            });
            vagas.forEach((v, k) => {
                if (v.i < total && !save.dias.includes(v.i)) por(ctx, envelope, v.x - 4, v.y - 27 + (calmo ? 0 : Math.round(Math.sin(t * 3 + k))));
            });
            borboleta(ctx, Math.round(74 + Math.sin(t * .5) * 50), Math.round(66 + Math.sin(t * 1.3) * 7), t, '#ff8fc0');
            coracoes.forEach(c => {
                if (c.t > 0) mapa(ctx, CORACAO, c.x + Math.sin(c.t * 5) * 2, c.y - c.t * 15, c.cor);
            });
        }

        tela.addEventListener('click', event => {
            const caixa = tela.getBoundingClientRect();
            const x = (event.clientX - caixa.left) / caixa.width * W;
            const y = (event.clientY - caixa.top) / caixa.height * H;
            const [d, v] = vagas.map(o => [Math.hypot(o.x - x, o.y - (o.i < total ? 13 : 4) - y), o]).sort((a, b) => a[0] - b[0])[0];
            if (d > 15 || v.i >= DIAS.length) return;
            if (v.i < total) abrir(v.i);
            else voz.dizer(FALAS.diaBroto);
        });
        pegar('caixa').addEventListener('click', () => voz.completar());
        amanhecer();
        animar(tela, desenhar);
    }

    // =====================================================
    // 5. O CONVITE (entry de 26.12)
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

    // Os pincéis e as bonequinhas, pra outras entries em pixel art (virada.js).
    window.birdflashPixel = { INK, JULIA, DUDA, CORACAO, calmo, R, bola, mapa, folha, sprite, por, misturar, sorte, suave, boneca, criarFala, animar, rolar };

    function iniciar() {
        iniciarJardim();
        iniciarCampo();
        iniciarFloricultura();
        iniciarCanteiro();
        iniciarConvite();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
    else iniciar();
})();
