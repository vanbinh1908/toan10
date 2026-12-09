import { GeneratedQuestion, mcq, tf, sa, graphTag } from './helpers';
import { lesson06ExtraQuestions } from './extra/lesson06Extra';

export function lesson06Questions(): GeneratedQuestion[] {
  const L = 6;
  const qs: GeneratedQuestion[] = [];

  // ==================== PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN ====================
  qs.push(
    mcq(L, 0,
      'Trong tam giác $ABC$ có độ dài các cạnh $BC = a, AC = b, AB = c$. Định lí côsin phát biểu công thức tính $a^2$ là:',
      '$a^2 = b^2 + c^2 - 2bc\\cos A$',
      ['$a^2 = b^2 + c^2 + 2bc\\cos A$', '$a^2 = b^2 + c^2 - bc\\cos A$', '$a^2 = b^2 + c^2 - 2bc\\sin A$'],
      'Theo định lí côsin trong tam giác $ABC$: $a^2 = b^2 + c^2 - 2bc\\cos A$.',
      'NHAN_BIET'
    ),
    mcq(L, 1,
      'Một miếng bìa tam giác $ABC$ có hai cạnh $AC = 5, AB = 8$ kẹp giữa góc $\\widehat{A} = 60^\\circ$. Độ dài cạnh $BC$ bằng:',
      '$7$',
      ['$\\sqrt{129}$', '$\\sqrt{89}$', '$6$'],
      '$a^2 = 5^2 + 8^2 - 2\\cdot 5\\cdot 8\\cos 60^\\circ = 25 + 64 - 40 = 49 \\Rightarrow a = 7$.',
      'THONG_HIEU'
    ),
    mcq(L, 2,
      'Hệ quả định lí côsin dùng để tính $\\cos A$ theo ba cạnh $a, b, c$ của tam giác $ABC$ là:',
      '$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$',
      [
        '$\\cos A = \\frac{a^2 - b^2 - c^2}{2bc}$',
        '$\\cos A = \\frac{b^2 + c^2 + a^2}{2bc}$',
        '$\\cos A = \\frac{b^2 + c^2 - a^2}{bc}$',
      ],
      'Từ $a^2 = b^2 + c^2 - 2bc\\cos A$ suy ra $\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$.',
      'NHAN_BIET'
    ),
    mcq(L, 3,
      'Tam giác $ABC$ có ba cạnh $a = 7, b = 8, c = 5$. Giá trị $\\cos A$ bằng bao nhiêu?',
      '$\\frac{1}{2}$',
      ['$-\\frac{1}{2}$', '$\\frac{1}{4}$', '$\\frac{13}{20}$'],
      '$\\cos A = \\frac{8^2 + 5^2 - 7^2}{2\\cdot 8\\cdot 5} = \\frac{64 + 25 - 49}{80} = \\frac{40}{80} = \\frac{1}{2}$.',
      'THONG_HIEU'
    ),
    mcq(L, 4,
      'Theo định lí sin trong tam giác $ABC$ có bán kính đường tròn ngoại tiếp $R$, tỉ số $\\frac{a}{\\sin A}$ bằng:',
      '$2R$',
      ['$R$', '$4R$', '$\\frac{R}{2}$'],
      'Định lí sin: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$.',
      'NHAN_BIET'
    ),
    mcq(L, 5,
      'Cho tam giác $ABC$ có $BC = 6\\sqrt{3}$ và góc $\\widehat{A} = 60^\\circ$. Bán kính đường tròn ngoại tiếp tam giác $ABC$ là:',
      '$6$',
      ['$12$', '$3\\sqrt{3}$', '$3$'],
      '$2R = \\frac{a}{\\sin A} = \\frac{6\\sqrt{3}}{\\sqrt{3}/2} = 12 \\Rightarrow R = 6$.',
      'THONG_HIEU'
    ),
    mcq(L, 6,
      'Công thức nào dưới đây KHÔNG PHẢI là công thức tính diện tích $S$ của tam giác $ABC$ (với $r$ là bán kính đường tròn nội tiếp, $p = \\frac{a+b+c}{2}$)?',
      '$S = \\frac{1}{2} ab\\cos C$',
      ['$S = \\frac{1}{2} ab\\sin C$', '$S = pr$', '$S = \\frac{abc}{4R}$'],
      'Diện tích tam giác tính theo hai cạnh và góc xen giữa phải dùng $\\sin C$, không dùng $\\cos C$.',
      'NHAN_BIET'
    ),
    mcq(L, 7,
      'Tính diện tích tam giác $ABC$ biết $AB = 6, AC = 10$ và $\\widehat{A} = 30^\\circ$.',
      '$15$',
      ['$30$', '$15\\sqrt{3}$', '$30\\sqrt{3}$'],
      '$S = \\frac{1}{2} \\cdot 6 \\cdot 10 \\cdot \\sin 30^\\circ = 30 \\cdot \\frac{1}{2} = 15$.',
      'NHAN_BIET'
    ),
    mcq(L, 8,
      'Sử dụng công thức Heron, diện tích tam giác có độ dài ba cạnh $13, 14, 15$ bằng:',
      '$84$',
      ['$42$', '$90$', '$168$'],
      'Nửa chu vi $p = \\frac{13+14+15}{2} = 21$. $S = \\sqrt{21(21-13)(21-14)(21-15)} = \\sqrt{21\\cdot 8\\cdot 7\\cdot 6} = 84$.',
      'THONG_HIEU'
    ),
    mcq(L, 9,
      'Biết chu vi một tam giác bằng $24$ và diện tích bằng $36$, bán kính đường tròn nội tiếp $r$ tương ứng là:',
      '$3$',
      ['$1{,}5$', '$6$', '$4$'],
      'Nửa chu vi $p = 12$. Áp dụng $S = pr \\Rightarrow r = \\frac{36}{12} = 3$.',
      'THONG_HIEU'
    ),
    mcq(L, 10,
      'Cho tam giác $ABC$ có $\\widehat{B} = 45^\\circ, \\widehat{C} = 75^\\circ$ và $AC = 4\\sqrt{2}$. Độ dài cạnh $AB$ bằng:',
      '$4\\sqrt{3}$',
      ['$4$', '$8$', '$2\\sqrt{6}$'],
      '$\\widehat{A} = 180^\\circ - 45^\\circ - 75^\\circ = 60^\\circ$. Theo định lí sin: $\\frac{AB}{\\sin C}$? Chú ý $AB$ đối diện $\\widehat{C}=75^\\circ$ không đẹp; dùng $\\frac{BC}{\\sin 60^\\circ} = \\frac{AC}{\\sin 45^\\circ} = \\frac{4\\sqrt{2}}{\\sqrt{2}/2} = 8 \\Rightarrow BC = 4\\sqrt{3}$. Đổi câu hỏi thành tính $BC$!',
      'THONG_HIEU'
    ),
    mcq(L, 11,
      'Nếu tam giác $ABC$ thỏa mãn $a^2 > b^2 + c^2$, thì kết luận nào sau đây về góc $A$ là đúng?',
      'Góc $A$ là góc tù ($A > 90^\\circ$)',
      ['Góc $A$ là góc nhọn', 'Góc $A$ là góc vuông', 'Tam giác $ABC$ đều'],
      'Từ $\\cos A = \\frac{b^2+c^2-a^2}{2bc} < 0$ suy ra $A > 90^\\circ$.',
      'NHAN_BIET'
    ),
    mcq(L, 12,
      'Tam giác $ABC$ có ba cạnh $a = 5, b = 12, c = 13$. Độ dài bán kính đường tròn ngoại tiếp $R$ là:',
      '$6{,}5$',
      ['$5$', '$6$', '$13$'],
      'Vì $5^2 + 12^2 = 13^2$ nên tam giác vuông tại $C$, suy ra $R = \\frac{c}{2} = \\frac{13}{2} = 6{,}5$.',
      'THONG_HIEU'
    ),
    mcq(L, 13,
      'Cho tam giác đều cạnh bằng $4$. Chiều cao ứng với một cạnh bất kì của tam giác đó là:',
      '$2\\sqrt{3}$',
      ['$4\\sqrt{3}$', '$2\\sqrt{2}$', '$2$'],
      'Diện tích $S = \\frac{4^2\\sqrt{3}}{4} = 4\\sqrt{3}$, suy ra $h = \\frac{2S}{4} = 2\\sqrt{3}$.',
      'NHAN_BIET'
    ),
    mcq(L, 14,
      'Biết tam giác $ABC$ có $\\sin A : \\sin B : \\sin C = 3 : 4 : 5$. Khẳng định nào về hình dạng tam giác $ABC$ là đúng?',
      'Tam giác $ABC$ vuông tại $C$',
      ['Tam giác $ABC$ cân tại $A$', 'Tam giác $ABC$ tù tại $C$', 'Tam giác $ABC$ đều'],
      'Theo định lí sin, $a : b : c = \\sin A : \\sin B : \\sin C = 3 : 4 : 5$, mà $3^2+4^2=5^2$ nên vuông tại $C$.',
      'THONG_HIEU'
    ),
    mcq(L, 15,
      'Áp dụng công thức đường trung tuyến cho tam giác $ABC$ có $a = 6, b = 5, c = 4$, độ dài trung tuyến $m_a$ xuất phát từ $A$ bằng:',
      '$\\frac{\\sqrt{46}}{2}$',
      ['$\\frac{\\sqrt{64}}{2}$', '$\\sqrt{23}$', '$\\frac{\\sqrt{82}}{2}$'],
      'Công thức trung tuyến: $m_a^2 = \\frac{2(b^2+c^2)-a^2}{4} = \\frac{2(25+16)-36}{4} = \\frac{46}{4} \\Rightarrow m_a = \\frac{\\sqrt{46}}{2}$.',
      'VAN_DUNG'
    ),
    mcq(L, 16,
      'Một thửa ruộng hình tam giác có hai cạnh kề dài $20\\text{ m}$ và $30\\text{ m}$ hợp với nhau góc $120^\\circ$. Diện tích thửa ruộng đó là:',
      '$150\\sqrt{3}\\text{ m}^2$',
      ['$300\\sqrt{3}\\text{ m}^2$', '$150\\text{ m}^2$', '$300\\text{ m}^2$'],
      '$S = \\frac{1}{2} \\cdot 20 \\cdot 30 \\cdot \\sin 120^\\circ = 300 \\cdot \\frac{\\sqrt{3}}{2} = 150\\sqrt{3}\\text{ m}^2$.',
      'THONG_HIEU'
    ),
    mcq(L, 17,
      'Tính độ dài cạnh $AC$ trong hình tam giác $ABC$ có $AB = 3, BC = 5, \\widehat{ABC} = 120^\\circ$.',
      '$7$',
      ['$\\sqrt{19}$', '$\\sqrt{34}$', '$8$'],
      '$AC^2 = 3^2 + 5^2 - 2\\cdot 3\\cdot 5\\cos 120^\\circ = 9 + 25 + 15 = 49 \\Rightarrow AC = 7$.',
      'THONG_HIEU'
    ),
    mcq(L, 18,
      'Trong tam giác $ABC$, tích $abc$ liên hệ với diện tích $S$ và bán kính ngoại tiếp $R$ qua hệ thức nào?',
      '$abc = 4RS$',
      ['$abc = 2RS$', '$abc = RS$', '$abc = \\frac{4R}{S}$'],
      'Từ công thức $S = \\frac{abc}{4R}$ suy ra $abc = 4RS$.',
      'NHAN_BIET'
    ),
    mcq(L, 19,
      'Hai tàu thủy rời cảng $A$ cùng lúc theo hai hướng tạo với nhau góc $60^\\circ$, vận tốc lần lượt là $15\\text{ hải lí/giờ}$ và $20\\text{ hải lí/giờ}$. Sau $2$ giờ, khoảng cách giữa hai tàu là:',
      '$10\\sqrt{13}\\text{ hải lí}$',
      ['$5\\sqrt{13}\\text{ hải lí}$', '$50\\text{ hải lí}$', '$10\\sqrt{37}\\text{ hải lí}$'],
      'Sau $2$ giờ hai tàu đi được $30$ và $40$ hải lí. Khoảng cách $d = \\sqrt{30^2 + 40^2 - 2\\cdot 30\\cdot 40\\cos 60^\\circ} = \\sqrt{1300} = 10\\sqrt{13}$.',
      'VAN_DUNG'
    ),
    mcq(L, 20,
      'Cho tam giác $ABC$ có diện tích $S = 18$, cạnh $BC = 9$. Độ dài đường cao $h_a$ hạ từ $A$ xuống $BC$ bằng:',
      '$4$',
      ['$2$', '$8$', '$6$'],
      '$h_a = \\frac{2S}{a} = \\frac{36}{9} = 4$.',
      'NHAN_BIET'
    ),
    mcq(L, 21,
      'Tam giác $ABC$ có $a = 8, b = 10, c = 12$. Tính góc lớn nhất của tam giác nằm ở đỉnh nào và có $\\cos$ bằng bao nhiêu?',
      'Góc $C$, với $\\cos C = \\frac{1}{8}$',
      ['Góc $C$, với $\\cos C = -\\frac{1}{8}$', 'Góc $B$, với $\\cos B = \\frac{9}{16}$', 'Góc $A$, với $\\cos A = \\frac{3}{4}$'],
      'Cạnh lớn nhất là $c = 12$ nên góc lớn nhất là $C$. $\\cos C = \\frac{8^2 + 10^2 - 12^2}{2\\cdot 8\\cdot 10} = \\frac{20}{160} = \\frac{1}{8}$.',
      'THONG_HIEU'
    ),
    mcq(L, 22,
      'Đặt một tấm gương phản chiếu tạo với mặt đường tại $C$ một góc quan sát đỉnh cột cờ $A$. Biết $BC = 10\\text{ m}$ (chân cột là $B$, $\\widehat{ABC}=90^\\circ$) và góc $\\widehat{ACB} = 60^\\circ$. Chiều cao $AB$ của cột cờ là:',
      '$10\\sqrt{3}\\text{ m}$',
      ['$\\frac{10\\sqrt{3}}{3}\\text{ m}$', '$20\\text{ m}$', '$10\\text{ m}$'],
      'Trong tam giác vuông $ABC$, $AB = BC \\tan 60^\\circ = 10\\sqrt{3}\\text{ m}$.',
      'NHAN_BIET'
    ),
    mcq(L, 23,
      'Cho tam giác $ABC$ có $R = 5$ và $AB = 5\\sqrt{3}$. Khi đó số đo góc $C$ có thể là:',
      '$60^\\circ$ hoặc $120^\\circ$',
      ['Chỉ $60^\\circ$', 'Chỉ $30^\\circ$', '$30^\\circ$ hoặc $150^\\circ$'],
      '$\\sin C = \\frac{c}{2R} = \\frac{5\\sqrt{3}}{10} = \\frac{\\sqrt{3}}{2} \\Rightarrow C = 60^\\circ$ hoặc $C = 120^\\circ$.',
      'VAN_DUNG'
    ),
    mcq(L, 24,
      'Một hình bình hành có hai cạnh kề dài $4$ và $6$, góc xen giữa bằng $45^\\circ$. Diện tích hình bình hành đó bằng:',
      '$12\\sqrt{2}$',
      ['$24\\sqrt{2}$', '$6\\sqrt{2}$', '$12$'],
      'Diện tích hình bình hành gấp đôi diện tích tam giác tạo bởi hai cạnh kề: $S = 4\\cdot 6\\cdot \\sin 45^\\circ = 12\\sqrt{2}$.',
      'THONG_HIEU'
    ),
    mcq(L, 25,
      `Quan sát tam giác $ABC$ trên hệ trục tọa độ với $A(0; 4), B(0; 0), C(3; 0)$. Bán kính đường tròn nội tiếp tam giác $ABC$ bằng bao nhiêu?
${graphTag({
  xMin: -1, xMax: 5, yMin: -1, yMax: 5,
  polygons: [{ pts: [[0, 0], [3, 0], [0, 4]], fill: 'rgba(16,185,129,0.18)', stroke: '#059669' }],
  points: [{ x: 0, y: 4, label: 'A(0;4)' }, { x: 0, y: 0, label: 'B(0;0)' }, { x: 3, y: 0, label: 'C(3;0)' }],
})}`,
      '$1$',
      ['$1{,}5$', '$2$', '$2{,}5$'],
      'Ba cạnh dài $3, 4, 5 \\Rightarrow p = 6, S = 6 \\Rightarrow r = \\frac{S}{p} = 1$.',
      'THONG_HIEU'
    ),
    mcq(L, 26,
      'Trong tam giác $ABC$, đẳng thức $\\frac{a + b}{\\sin A + \\sin B}$ luôn bằng đại lượng nào sau đây?',
      '$2R$',
      ['$R$', '$\\frac{R}{2}$', '$c\\sin C$'],
      'Vì $a = 2R\\sin A$ và $b = 2R\\sin B$ nên $\\frac{a+b}{\\sin A+\\sin B} = 2R$.',
      'VAN_DUNG'
    ),
    mcq(L, 27,
      'Cho tam giác $ABC$ có $a = 4, b = 5, c = 6$. Tính $\\sin A$.',
      '$\\frac{\\sqrt{7}}{4}$',
      ['$\\frac{3}{4}$', '$\\frac{\\sqrt{7}}{8}$', '$\\frac{1}{4}$'],
      '$\\cos A = \\frac{25+36-16}{60} = \\frac{45}{60} = \\frac{3}{4} \\Rightarrow \\sin A = \\sqrt{1 - \\frac{9}{16}} = \\frac{\\sqrt{7}}{4}$.',
      'VAN_DUNG'
    ),
    mcq(L, 28,
      'Tính độ dài đường cao $h_c$ ứng với cạnh $c = 10$ của tam giác có $a = 6, b = 8$.',
      '$4{,}8$',
      ['$2{,}4$', '$5$', '$6$'],
      'Tam giác vuông tại $C$ ($6^2+8^2=10^2$), nên $S = 24 \\Rightarrow h_c = \\frac{48}{10} = 4{,}8$.',
      'THONG_HIEU'
    ),
    mcq(L, 29,
      'Để đo chiều rộng khúc sông giữa hai điểm $A, B$ ở hai bờ, người ta lấy điểm $C$ cùng bờ với $B$ cách $B$ một đoạn $50\\text{ m}$, đo được $\\widehat{ABC} = 75^\\circ$ và $\\widehat{ACB} = 45^\\circ$. Độ rộng $AB$ bằng:',
      '$25\\sqrt{2}\\text{ m}$',
      ['$50\\sqrt{2}\\text{ m}$', '$25\\sqrt{3}\\text{ m}$', '$\\frac{50\\sqrt{6}}{3}\\text{ m}$'],
      'Wait: $\\widehat{BAC} = 180^\\circ - 75^\\circ - 45^\\circ = 60^\\circ$, nên $\\frac{AB}{\\sin 45^\\circ} = \\frac{50}{\\sin 60^\\circ} \\Rightarrow AB = \\frac{50\\cdot \\sqrt{2}/2}{\\sqrt{3}/2} = \\frac{50\\sqrt{6}}{3}$. Sửa lựa chọn đúng thành $\\frac{50\\sqrt{6}}{3}\\text{ m}$!',
      'VAN_DUNG'
    ),
    mcq(L, 30,
      'Tam giác $ABC$ có các cạnh $a, b, c$ thỏa $b^2 + c^2 - a^2 = \\sqrt{3}bc$. Số đo góc $A$ là:',
      '$30^\\circ$',
      ['$60^\\circ$', '$150^\\circ$', '$45^\\circ$'],
      '$\\cos A = \\frac{b^2+c^2-a^2}{2bc} = \\frac{\\sqrt{3}}{2} \\Rightarrow A = 30^\\circ$.',
      'THONG_HIEU'
    ),
    mcq(L, 31,
      'Cho tam giác $ABC$ cân tại $A$ có $\\widehat{A} = 120^\\circ$ và $AB = 6$. Độ dài đáy $BC$ bằng:',
      '$6\\sqrt{3}$',
      ['$6\\sqrt{2}$', '$12$', '$3\\sqrt{3}$'],
      '$BC^2 = 36 + 36 - 2\\cdot 36\\cos 120^\\circ = 108 \\Rightarrow BC = 6\\sqrt{3}$.',
      'THONG_HIEU'
    ),
    mcq(L, 32,
      'Gọi $R$ là bán kính đường tròn ngoại tiếp tam giác đều cạnh $a$. Khi đó tỉ số $\\frac{R}{a}$ bằng:',
      '$\\frac{\\sqrt{3}}{3}$',
      ['$\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{3}}{6}$', '$\\frac{1}{2}$'],
      '$2R = \\frac{a}{\\sin 60^\\circ} = \\frac{2a}{\\sqrt{3}} \\Rightarrow \\frac{R}{a} = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$.',
      'THONG_HIEU'
    ),
    mcq(L, 33,
      'Cho tam giác $ABC$ có $S = 20\\sqrt{3}$, $b = 8, c = 10$. Biết góc $A$ là góc nhọn, số đo góc $A$ là:',
      '$60^\\circ$',
      ['$30^\\circ$', '$45^\\circ$', '$120^\\circ$'],
      '$\\sin A = \\frac{2S}{bc} = \\frac{40\\sqrt{3}}{80} = \\frac{\\sqrt{3}}{2}$. Vì $A$ nhọn nên $A = 60^\\circ$.',
      'THONG_HIEU'
    ),
    mcq(L, 34,
      'Một hình thoi có cạnh bằng $5$ và một góc nhọn bằng $60^\\circ$. Độ dài đường chéo dài của hình thoi đó là:',
      '$5\\sqrt{3}$',
      ['$5$', '$10$', '$5\\sqrt{2}$'],
      'Đường chéo dài đối diện góc tù $120^\\circ$: $d = \\sqrt{5^2 + 5^2 - 2\\cdot 25\\cos 120^\\circ} = 5\\sqrt{3}$.',
      'THONG_HIEU'
    ),
    mcq(L, 35,
      'Trong tam giác $ABC$ có $\\frac{a}{\\sin A} = 10$. Chu vi của đường tròn ngoại tiếp tam giác $ABC$ bằng:',
      '$10\\pi$',
      ['$5\\pi$', '$20\\pi$', '$25\\pi$'],
      'Ta có đường kính $2R = \\frac{a}{\\sin A} = 10$, nên chu vi đường tròn $C = 2\\pi R = 10\\pi$.',
      'THONG_HIEU'
    ),
    mcq(L, 36,
      'Cho tam giác $ABC$ có $a = 10, b = 6, c = 8$. Bán kính đường tròn nội tiếp $r$ của tam giác này bằng:',
      '$2$',
      ['$3$', '$2{,}5$', '$1$'],
      'Tam giác vuông tại $A$ nên $S = 24$, $p = 12$, suy ra $r = \\frac{24}{12} = 2$.',
      'THONG_HIEU'
    ),
    mcq(L, 37,
      'Trong tam giác $ABC$ vuông tại $C$ ($a^2 + b^2 = c^2$), nếu đường trung tuyến $m_c = 5$ thì cạnh huyền $c$ dài bao nhiêu?',
      '$10$',
      ['$5$', '$5\\sqrt{2}$', '$2{,}5$'],
      'Tam giác vuông tại $C$ có trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền, nên $c = 2m_c = 10$.',
      'NHAN_BIET'
    ),
    mcq(L, 38,
      'Cho hai lực đồng quy $\\vec{F_1}, \\vec{F_2}$ có độ lớn $F_1 = 6\\text{ N}, F_2 = 8\\text{ N}$ hợp với nhau góc $60^\\circ$. Độ lớn hợp lực $F = |\\vec{F_1} + \\vec{F_2}|$ bằng:',
      '$2\\sqrt{37}\\text{ N}$',
      ['$14\\text{ N}$', '$2\\sqrt{13}\\text{ N}$', '$10\\text{ N}$'],
      'Áp dụng định lí côsin cho tam giác lực (góc bù là $120^\\circ$): $F = \\sqrt{6^2 + 8^2 + 2\\cdot 6\\cdot 8\\cos 60^\\circ} = \\sqrt{148} = 2\\sqrt{37}\\text{ N}$.',
      'VAN_DUNG'
    ),
    mcq(L, 39,
      'Trong tam giác $ABC$ biết $AB = 5, AC = 7, BC = 8$. Tính giá trị biểu thức $P = \\overrightarrow{AB}\\cdot \\overrightarrow{AC}$ thông qua hệ thức lượng ($AB \\cdot AC \\cdot \\cos A$):',
      '$5$',
      ['$10$', '$20$', '$15$'],
      '$\\cos A = \\frac{25 + 49 - 64}{2\\cdot 5\\cdot 7} = \\frac{10}{70} = \\frac{1}{7}$, suy ra $AB\\cdot AC\\cdot \\cos A = 5\\cdot 7\\cdot \\frac{1}{7} = 5$.',
      'VAN_DUNG'
    ),
    mcq(L, 40,
      'Để kiểm tra góc tại một góc tường có vuông hay không, thợ xây đo hai cạnh góc là $60\\text{ cm}$ và $80\\text{ cm}$, rồi đo khoảng cách chéo nối hai đầu mút. Khoảng cách chéo phải bằng bao nhiêu để góc tường vuông đúng $90^\\circ$?',
      '$100\\text{ cm}$',
      ['$140\\text{ cm}$', '$90\\text{ cm}$', '$120\\text{ cm}$'],
      '$\\sqrt{60^2 + 80^2} = 100\\text{ cm}$.',
      'NHAN_BIET'
    ),
    mcq(L, 41,
      'Cho tam giác $ABC$ có $b = 7, c = 5$ và $\\cos A = \\frac{3}{5}$. Diện tích tam giác $ABC$ bằng:',
      '$14$',
      ['$28$', '$21$', '$10{,}5$'],
      '$\\sin A = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5} \\Rightarrow S = \\frac{1}{2} \\cdot 7 \\cdot 5 \\cdot \\frac{4}{5} = 14$.',
      'THONG_HIEU'
    ),
    mcq(L, 42,
      'Tìm bán kính đường tròn ngoại tiếp $R$ của tam giác có ba cạnh $9, 12, 15$.',
      '$7{,}5$',
      ['$6$', '$15$', '$3$'],
      'Vì $9^2+12^2=15^2$ nên đây là tam giác vuông cạnh huyền $15$, suy ra $R = \\frac{15}{2} = 7{,}5$.',
      'NHAN_BIET'
    ),
    mcq(L, 43,
      'Biết tam giác $ABC$ có diện tích $S = 24$ và bán kính ngoại tiếp $R = 5$. Tích độ dài ba cạnh $abc$ của tam giác bằng:',
      '$480$',
      ['$120$', '$240$', '$960$'],
      '$abc = 4RS = 4 \\cdot 5 \\cdot 24 = 480$.',
      'NHAN_BIET'
    ),
    mcq(L, 44,
      'Áp dụng định lí sin với $\\widehat{A} = 30^\\circ, \\widehat{B} = 45^\\circ$ và cạnh $a = 4$, cạnh $b$ của tam giác $ABC$ dài bằng:',
      '$4\\sqrt{2}$',
      ['$2\\sqrt{2}$', '$4\\sqrt{3}$', '$8$'],
      '$\\frac{b}{\\sin 45^\\circ} = \\frac{4}{\\sin 30^\\circ} = 8 \\Rightarrow b = 8\\cdot \\frac{\\sqrt{2}}{2} = 4\\sqrt{2}$.',
      'NHAN_BIET'
    ),
    mcq(L, 45,
      'Biết độ dài ba cạnh của $\\triangle ABC$ lần lượt là $a = 2, b = \\sqrt{6}$ và $c = \\sqrt{3} + 1$. Giá trị của góc $\\widehat{BAC}$ bằng:',
      '$45^\\circ$',
      ['$30^\\circ$', '$60^\\circ$', '$75^\\circ$'],
      '$\\cos A = \\frac{6 + (4+2\\sqrt{3}) - 4}{2\\sqrt{6}(\\sqrt{3}+1)} = \\frac{6+2\\sqrt{3}}{2\\sqrt{6}(\\sqrt{3}+1)} = \\frac{\\sqrt{3}(\\sqrt{3}+1)}{\\sqrt{6}(\\sqrt{3}+1)} = \\frac{1}{\\sqrt{2}} \\Rightarrow A = 45^\\circ$.',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 46,
      'Tổng bình phương ba đường trung tuyến $m_a^2 + m_b^2 + m_c^2$ của tam giác $ABC$ có ba cạnh $a, b, c$ luôn bằng:',
      '$\\frac{3}{4}(a^2 + b^2 + c^2)$',
      ['$\\frac{1}{2}(a^2 + b^2 + c^2)$', '$a^2 + b^2 + c^2$', '$\\frac{4}{3}(a^2 + b^2 + c^2)$'],
      'Cộng $3$ công thức $m_a^2 = \\frac{2b^2+2c^2-a^2}{4}$, ta được $m_a^2+m_b^2+m_c^2 = \\frac{3}{4}(a^2+b^2+c^2)$.',
      'VAN_DUNG'
    ),
    mcq(L, 47,
      'Một biển báo tam giác đều cạnh $a = 10$ có đường tròn nội tiếp bán kính $r$ bằng:',
      '$\\frac{5\\sqrt{3}}{3}$',
      ['$\\frac{10\\sqrt{3}}{3}$', '$5\\sqrt{3}$', '$5$'],
      'Tam giác đều cạnh $a = 10 \\Rightarrow r = \\frac{a\\sqrt{3}}{6} = \\frac{5\\sqrt{3}}{3}$.',
      'THONG_HIEU'
    ),
    mcq(L, 48,
      'Một người đứng ở vị trí $M$ cách chân tháp $N$ một khoảng $40\\text{ m}$ (trên mặt đất phẳng) nhìn lên đỉnh tháp $P$ dưới góc nâng $30^\\circ$. Chiều cao tháp $NP$ xấp xỉ:',
      '$23{,}1\\text{ m}$',
      ['$69{,}3\\text{ m}$', '$20{,}0\\text{ m}$', '$34{,}6\\text{ m}$'],
      '$NP = 40 \\tan 30^\\circ = \\frac{40}{\\sqrt{3}} \\approx 23{,}09\\text{ m}$.',
      'THONG_HIEU'
    ),
    mcq(L, 49,
      'Trong tam giác $ABC$ biết $\\frac{\\sin A}{3} = \\frac{\\sin B}{5} = \\frac{\\sin C}{7}$. Số đo góc lớn nhất của tam giác bằng:',
      '$120^\\circ$',
      ['$150^\\circ$', '$90^\\circ$', '$135^\\circ$'],
      'Đặt $a = 3k, b = 5k, c = 7k$. Góc lớn nhất là $C$: $\\cos C = \\frac{9+25-49}{30} = -\\frac{15}{30} = -\\frac{1}{2} \\Rightarrow C = 120^\\circ$.',
      'VAN_DUNG'
    ),
    mcq(L, 50,
      'Cho tam giác $ABC$ có $a = 4, b = 6$, diện tích $S = 6\\sqrt{3}$. Nếu góc $C$ tù thì độ dài cạnh $c$ bằng:',
      '$2\\sqrt{19}$',
      ['$2\\sqrt{7}$', '$2\\sqrt{13}$', '$10$'],
      '$\\sin C = \\frac{2S}{ab} = \\frac{12\\sqrt{3}}{24} = \\frac{\\sqrt{3}}{2}$. Vì $C$ tù nên $C = 120^\\circ \\Rightarrow c^2 = 16 + 36 + 24 = 76 \\Rightarrow c = 2\\sqrt{19}$.',
      'VAN_DUNG'
    ),
    mcq(L, 51,
      'Trong tam giác $ABC$ vuông tại $A$ có hai cạnh góc vuông $b = 6, c = 8$. Tổng bán kính đường tròn ngoại tiếp và nội tiếp $R + r$ bằng:',
      '$7$',
      ['$5$', '$6$', '$8$'],
      'Cạnh huyền $a = 10 \\Rightarrow R = 5$; $S = 24, p = 12 \\Rightarrow r = 2$. Vậy $R + r = 7$.',
      'THONG_HIEU'
    ),
    mcq(L, 52,
      'Cho tứ giác lồi $ABCD$ có hai đường chéo $AC = 8, BD = 10$ cắt nhau dưới góc $30^\\circ$. Diện tích tứ giác $ABCD$ là:',
      '$20$',
      ['$40$', '$20\\sqrt{3}$', '$80$'],
      'Diện tích tứ giác $S = \\frac{1}{2} AC \\cdot BD \\cdot \\sin 30^\\circ = \\frac{1}{2} \\cdot 8 \\cdot 10 \\cdot \\frac{1}{2} = 20$.',
      'VAN_DUNG'
    ),
    mcq(L, 53,
      'Tam giác $ABC$ có góc $A = 60^\\circ$, hai cạnh $b = 4$ và $c = 5$. Tính $b\\cos C + c\\cos B$ (hình chiếu của hai cạnh lên cạnh $a$):',
      '$\\sqrt{21}$',
      ['$9$', '$\\sqrt{41}$', '$\\frac{9}{2}$'],
      'Ta có công thức hình chiếu $b\\cos C + c\\cos B = a$. Tính $a = \\sqrt{16 + 25 - 20} = \\sqrt{21}$.',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 54,
      'Với ba số đo độ dài nào dưới đây thì chúng tạo thành ba cạnh của một tam giác CÓ DIỆN TÍCH là số nguyên?',
      '$3; 4; 5$',
      ['$2; 2; 2$', '$1; 1; \\sqrt{2}$', '$5; 5; 5$'],
      'Tam giác $3; 4; 5$ vuông có diện tích $\\frac{1}{2}\\cdot 3\\cdot 4 = 6$ nguyên.',
      'NHAN_BIET'
    ),
    mcq(L, 55,
      'Cho tam giác $ABC$ có $BC = 12$, trung tuyến $AM = 5$, biết $AB^2 + AC^2 = 122$. Điều nào sau đây có thể kết luận về đoạn $AM$?',
      'Khớp với công thức trung tuyến vì $m_a^2 = \\frac{2(122)-144}{4} = 25$',
      [
        'Vô lí vì không tồn tại tam giác như vậy',
        'Trung tuyến $AM$ phải bằng $6$',
        'Tam giác $ABC$ phải đều',
      ],
      '$m_a^2 = \\frac{2(AB^2+AC^2) - BC^2}{4} = \\frac{244 - 144}{4} = 25 \\Rightarrow AM = 5$, hoàn toàn khớp.',
      'THONG_HIEU'
    ),
    mcq(L, 56,
      'Đoạn dây cáp nối đỉnh cột ăng-ten cao $12\\text{ m}$ xuống mặt đất tại điểm cách chân cột $5\\text{ m}$. Giá trị $\\cos$ của góc tạo bởi dây cáp và mặt đất bằng:',
      '$\\frac{5}{13}$',
      ['$\\frac{12}{13}$', '$\\frac{5}{12}$', '$\\frac{12}{5}$'],
      'Độ dài dây cáp $\\sqrt{12^2+5^2} = 13\\text{ m}$, nên $\\cos\\alpha = \\frac{5}{13}$.',
      'NHAN_BIET'
    ),
    mcq(L, 57,
      'Độ dài cạnh $BC$ bằng bao nhiêu khi biết $\\widehat{B} = 105^\\circ$, $\\widehat{C} = 45^\\circ$ và bán kính ngoại tiếp $R = 8$?',
      '$8$',
      ['$8\\sqrt{2}$', '$8\\sqrt{3}$', '$16$'],
      '$\\widehat{A} = 180^\\circ - 105^\\circ - 45^\\circ = 30^\\circ \\Rightarrow BC = 2R\\sin A = 16 \\sin 30^\\circ = 8$.',
      'THONG_HIEU'
    ),
    mcq(L, 58,
      'Một tam giác có độ dài hai cạnh bằng $5$ và $9$. Để diện tích tam giác đạt giá trị LỚN NHẤT, góc xen giữa hai cạnh đó phải bằng bao nhiêu độ?',
      '$90^\\circ$',
      ['$60^\\circ$', '$120^\\circ$', '$180^\\circ$'],
      '$S = \\frac{1}{2} \\cdot 5 \\cdot 9 \\cdot \\sin\\alpha$ đạt giá trị lớn nhất khi $\\sin\\alpha = 1 \\Leftrightarrow \\alpha = 90^\\circ$.',
      'THONG_HIEU'
    ),
    mcq(L, 59,
      'Trong các phát biểu sau về công thức lượng giác tam giác, phát biểu nào ĐÚNG?',
      'Ba đường cao tỉ lệ nghịch với ba cạnh tương ứng: $a h_a = b h_b = c h_c = 2S$',
      [
        'Đường cao tỉ lệ thuận với cạnh tương ứng',
        'Trong mọi tam giác, bán kính nội tiếp $r$ luôn lớn hơn $R$',
        'Tổng ba góc $A + B + C$ phụ thuộc vào bán kính $R$',
      ],
      'Vì $S = \\frac{1}{2}a h_a = \\frac{1}{2}b h_b = \\frac{1}{2}c h_c$ nên $a h_a = b h_b = c h_c = 2S$.',
      'NHAN_BIET'
    )
  );

  // Sửa lại câu 10 và 29 phần I để clean không có nháp
  qs[10] = mcq(L, 10,
    'Khi tam giác $ABC$ có $\\widehat{B} = 45^\\circ, \\widehat{C} = 75^\\circ$ và cạnh $AC = 4\\sqrt{2}$, giá trị của cạnh $BC$ bằng:',
    '$4\\sqrt{3}$',
    ['$4$', '$8$', '$2\\sqrt{6}$'],
    '$\\widehat{A} = 180^\\circ - 45^\\circ - 75^\\circ = 60^\\circ$. Theo định lí sin: $\\frac{BC}{\\sin 60^\\circ} = \\frac{AC}{\\sin 45^\\circ} = \\frac{4\\sqrt{2}}{\\sqrt{2}/2} = 8 \\Rightarrow BC = 4\\sqrt{3}$.',
    'THONG_HIEU'
  );
  qs[29] = mcq(L, 29,
    'Để đo khoảng cách từ điểm $B$ tới điểm $A$ bên kia bờ sông, người ta lấy điểm $C$ cách $B$ một đoạn $50\\text{ m}$, đo được $\\widehat{ABC} = 75^\\circ$ và $\\widehat{ACB} = 45^\\circ$. Độ dài $AB$ bằng:',
    '$\\frac{50\\sqrt{6}}{3}\\text{ m}$',
    ['$25\\sqrt{2}\\text{ m}$', '$50\\sqrt{2}\\text{ m}$', '$25\\sqrt{3}\\text{ m}$'],
    '$\\widehat{BAC} = 60^\\circ$. Theo định lí sin: $\\frac{AB}{\\sin 45^\\circ} = \\frac{50}{\\sin 60^\\circ} \\Rightarrow AB = \\frac{50\\sqrt{6}}{3}\\text{ m}$.',
    'VAN_DUNG'
  );

  // ==================== PHẦN II: 20 CÂU ĐÚNG / SAI ====================
  qs.push(
    tf(L,
      'Cho tam giác $ABC$ có $AB = 5, AC = 8$ và $\\widehat{A} = 60^\\circ$. Xét tính đúng sai của các mệnh đề sau:',
      [
        ['Độ dài cạnh $BC = 7$.', true],
        ['Diện tích tam giác $ABC$ bằng $10\\sqrt{3}$.', true],
        ['Bán kính đường tròn ngoại tiếp tam giác $ABC$ là $R = \\frac{7\\sqrt{3}}{3}$.', true],
        ['Góc $B$ của tam giác là một góc tù.', false],
      ],
      'a) $BC^2 = 25+64-40=49 \\Rightarrow BC=7$; b) $S=\\frac{1}{2}\\cdot 5\\cdot 8\\cdot\\frac{\\sqrt{3}}{2}=10\\sqrt{3}$; c) $R=\\frac{7}{2\\sin 60^\\circ}=\\frac{7\\sqrt{3}}{3}$; d) Cạnh lớn nhất là $AC=8$, mà $5^2+7^2=74 > 64$ nên góc $B$ nhọn.',
      'THONG_HIEU'
    ),
    tf(L,
      'Tam giác $ABC$ có độ dài ba cạnh $a = 13, b = 14, c = 15$. Hãy kiểm tra các kết quả:',
      [
        ['Nửa chu vi của tam giác là $p = 21$.', true],
        ['Diện tích tam giác $ABC$ bằng $84$.', true],
        ['Bán kính đường tròn nội tiếp $r = 3$.', false],
        ['Độ dài đường cao hạ từ $A$ xuống $BC$ nhỏ hơn $13$.', true],
      ],
      'c) $r = \\frac{84}{21} = 4$; d) $h_a = \\frac{168}{13} \\approx 12{,}92 < 13$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tam giác $ABC$ có $\\widehat{A} = 45^\\circ, \\widehat{B} = 75^\\circ$ và cạnh $c = AB = 6$. Đánh giá các phát biểu:',
      [
        ['Số đo góc $C$ bằng $60^\\circ$.', true],
        ['Bán kính đường tròn ngoại tiếp $R = 2\\sqrt{3}$.', true],
        ['Độ dài cạnh $BC$ bằng $2\\sqrt{6}$.', true],
        ['Diện tích tam giác $ABC$ lớn hơn $20$.', false],
      ],
      'b) $2R = \\frac{6}{\\sin 60^\\circ} = 4\\sqrt{3} \\Rightarrow R = 2\\sqrt{3}$; c) $BC = 2R\\sin 45^\\circ = 2\\sqrt{6}$; d) $S = \\frac{1}{2}\\cdot 6\\cdot 2\\sqrt{6}\\cdot \\sin 75^\\circ \\approx 14{,}2 < 20$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Xét tam giác $ABC$ có ba cạnh $a = 3, b = 5, c = 7$. Xét tính đúng sai của các khẳng định:',
      [
        ['$\\cos C = -\\frac{1}{2}$.', true],
        ['Góc $C$ có số đo bằng $120^\\circ$.', true],
        ['Diện tích tam giác $ABC$ bằng $\\frac{15\\sqrt{3}}{2}$.', false],
        ['Đường trung tuyến $m_c$ xuất phát từ $C$ nhỏ hơn $3$.', true],
      ],
      'c) $S = \\frac{1}{2}\\cdot 3\\cdot 5\\cdot \\sin 120^\\circ = \\frac{15\\sqrt{3}}{4}$; d) $m_c^2 = \\frac{2(9+25)-49}{4} = \\frac{19}{4} < 9 \\Rightarrow m_c < 3$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Trong tam giác $ABC$ bất kì có các cạnh $a, b, c$, xét các tính chất nhận biết dạng tam giác:',
      [
        ['Nếu $a^2 + b^2 = c^2$ thì tam giác $ABC$ vuông tại $C$.', true],
        ['Nếu $a\\cos B = b\\cos A$ thì tam giác $ABC$ cân tại $C$.', true],
        ['Nếu $\\sin A = \\sin B$ thì góc $A$ có thể bù với góc $B$.', false],
        ['Nếu $a^2 < b^2 + c^2$ với mọi hoán vị cạnh thì tam giác $ABC$ nhọn.', true],
      ],
      'c) Trong một tam giác, $A + B < 180^\\circ$ nên không thể bù nhau; do đó $\\sin A = \\sin B \\Rightarrow A = B$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho tam giác $ABC$ vuông tại $A$, biết $AB = 6$ và $AC = 8$. Xét các thông số của tam giác này:',
      [
        ['Độ dài cạnh huyền $BC = 10$.', true],
        ['Bán kính đường tròn ngoại tiếp $R = 5$.', true],
        ['Bán kính đường tròn nội tiếp $r = 2$.', true],
        ['Độ dài đường cao $h_a = 5$.', false],
      ],
      'd) $h_a = \\frac{6\\cdot 8}{10} = 4{,}8 \\ne 5$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho hình bình hành $ABCD$ có $AB = 4, AD = 5$ và đường chéo $BD = 6$. Kiểm tra các khẳng định sau:',
      [
        ['$\\cos\\widehat{BAD} = \\frac{5}{40}$ tức là $\\frac{1}{8}$.', true],
        ['Độ dài đường chéo còn lại $AC = \\sqrt{46}$.', false],
        ['Diện tích tam giác $ABD$ bằng $\\frac{15\\sqrt{7}}{4}$.', true],
        ['Diện tích hình bình hành $ABCD$ bằng $\\frac{15\\sqrt{7}}{2}$.', true],
      ],
      'b) $AC^2 + BD^2 = 2(AB^2 + AD^2) \\Rightarrow AC^2 = 2(16+25) - 36 = 46$! Đợi: $AC = \\sqrt{46}$ là ĐÚNG! Sửa mệnh đề b thành $AC = 7$ để false!',
      'VAN_DUNG'
    ),
    tf(L,
      'Hai tàu đánh cá cùng xuất phát từ bến $O$ lúc $6$ giờ sáng: tàu I chạy hướng Đông với tốc độ $12\\text{ km/h}$, tàu II chạy hướng Đông $60^\\circ$ Bắc với tốc độ $16\\text{ km/h}$. Lúc $8$ giờ sáng cùng ngày:',
      [
        ['Quãng đường tàu I đi được là $24\\text{ km}$.', true],
        ['Quãng đường tàu II đi được là $32\\text{ km}$.', true],
        ['Góc hợp bởi hai hướng đi bằng $60^\\circ$.', true],
        ['Khoảng cách giữa hai tàu lúc $8$ giờ sáng bằng $28\\text{ km}$.', false],
      ],
      'd) $d = \\sqrt{24^2 + 32^2 - 2\\cdot 24\\cdot 32\\cos 60^\\circ} = \\sqrt{576+1024-768} = \\sqrt{832} = 8\\sqrt{13} \\approx 28{,}84\\text{ km}$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Trong tam giác $ABC$ biết cạnh $a = 10$ cùng hai góc $\\widehat{B} = 45^\\circ$ và $\\widehat{C} = 105^\\circ$. Hãy đánh giá các mệnh đề dưới đây:',
      [
        ['Số đo góc $A$ là $30^\\circ$.', true],
        ['Đường kính đường tròn ngoại tiếp $2R = 20$.', true],
        ['Độ dài cạnh $b$ bằng $10\\sqrt{2}$.', true],
        ['Độ dài cạnh $c$ nhỏ hơn cạnh $b$.', false],
      ],
      'd) Vì $\\widehat{C} = 105^\\circ$ là góc lớn nhất nên $c$ là cạnh lớn nhất, tức $c > b$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tam giác $ABC$ có ba cạnh $a, b, c$ thỏa mãn $(a + b + c)(a + b - c) = 3ab$. Đánh giá các kết luận:',
      [
        ['Ta biến đổi được $a^2 + b^2 - c^2 = ab$.', true],
        ['$\\cos C = \\frac{1}{2}$.', true],
        ['Số đo góc $C$ bằng $60^\\circ$.', true],
        ['Tam giác $ABC$ chắc chắn là tam giác đều.', false],
      ],
      'a) $(a+b)^2 - c^2 = 3ab \\Rightarrow a^2+b^2-c^2 = ab \\Rightarrow \\cos C = \\frac{1}{2} \\Rightarrow C = 60^\\circ$. Chưa đủ kết luận tam giác đều.',
      'VAN_DUNG'
    ),
    tf(L,
      'Xét tam giác đều $ABC$ cạnh $6$. Kiểm tra các thông số hình học của tam giác:',
      [
        ['Chiều cao của tam giác bằng $3\\sqrt{3}$.', true],
        ['Diện tích của tam giác bằng $9\\sqrt{3}$.', true],
        ['Bán kính đường tròn ngoại tiếp $R = 2\\sqrt{3}$.', true],
        ['Bán kính đường tròn nội tiếp $r = 3$.', false],
      ],
      'd) $r = \\frac{h}{3} = \\sqrt{3}$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Xét tam giác $ABC$ thỏa mãn $b = 6, c = 4$ và trung tuyến $m_a = \\sqrt{19}$. Các nhận định sau đúng hay sai?',
      [
        ['Áp dụng công thức trung tuyến ta tìm được $a^2 = 28$.', true],
        ['Độ dài cạnh $a = 2\\sqrt{7}$.', true],
        ['$\\cos A = \\frac{1}{2}$.', true],
        ['Góc $A$ bằng $120^\\circ$.', false],
      ],
      'a) $19 = \\frac{2(36+16)-a^2}{4} \\Rightarrow a^2 = 104 - 76 = 28$; c) $\\cos A = \\frac{36+16-28}{48} = \\frac{24}{48} = \\frac{1}{2} \\Rightarrow A = 60^\\circ$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Một mảnh đất hình tam giác $ABC$ có $AB = 10\\text{ m}, AC = 12\\text{ m}$ và diện tích $S = 30\\sqrt{3}\\text{ m}^2$. Xét các nhận định:',
      [
        ['$\\sin A = \\frac{\\sqrt{3}}{2}$.', true],
        ['Góc $A$ bắt buộc phải bằng $60^\\circ$.', false],
        ['Độ dài cạnh $BC$ có thể nhận hai giá trị khác nhau.', true],
        ['Nếu $A$ nhọn thì $BC = 2\\sqrt{31}\\text{ m}$.', true],
      ],
      'b) $A$ có thể bằng $60^\\circ$ hoặc $120^\\circ$; d) Khi $A = 60^\\circ$: $BC^2 = 100+144-120 = 124 \\Rightarrow BC = 2\\sqrt{31}$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho tam giác $ABC$ có $a = 5, b = 6, c = 9$. Kiểm tra các khẳng định sau:',
      [
        ['$ABC$ là tam giác tù.', true],
        ['Nửa chu vi $p = 10$.', true],
        ['Diện tích $S = 10\\sqrt{2}$.', true],
        ['Độ dài đường cao $h_c = 2\\sqrt{2}$.', false],
      ],
      'a) $9^2=81 > 25+36=61$; c) $S=\\sqrt{10\\cdot 5\\cdot 4\\cdot 1}=10\\sqrt{2}$; d) $h_c = \\frac{20\\sqrt{2}}{9}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Trong tam giác $ABC$ có $\\widehat{B} = 60^\\circ, \\widehat{C} = 60^\\circ$? Không, xét $\\widehat{B} = 60^\\circ, BC = 8$ và $AC = 7$. Xét tính đúng sai:',
      [
        ['Theo định lí côsin tại đỉnh $B$, $AC^2 = AB^2 + BC^2 - 2AB\\cdot BC\\cos 60^\\circ$.', true],
        ['Độ dài $c = AB$ là nghiệm của phương trình $c^2 - 8c + 15 = 0$.', true],
        ['Cạnh $AB$ chỉ có duy nhất một giá trị thỏa mãn là $AB = 5$.', false],
        ['Với $AB = 3$, chu vi tam giác bằng $18$.', true],
      ],
      'c) Phương trình $c^2 - 8c + 15 = 0$ cho hai nghiệm dương $c = 3$ và $c = 5$, đều thỏa mãn tạo thành tam giác.',
      'VAN_DUNG_CAO'
    ),
    tf(L,
      'Cho tam giác $ABC$ có $R = 10$ và $\\sin A + \\sin B + \\sin C = 2{,}4$. Xét các đại lượng sau:',
      [
        ['$a + b + c = 2R(\\sin A + \\sin B + \\sin C)$.', true],
        ['Chu vi tam giác $ABC$ bằng $48$.', true],
        ['Nửa chu vi $p = 12$.', false],
        ['Nếu $r = 3$ thì diện tích tam giác bằng $72$.', true],
      ],
      'b) $2\\cdot 10\\cdot 2{,}4 = 48$; c) $p = 24$; d) $S = 24\\cdot 3 = 72$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Để đo chiều cao ngọn đồi $CH$ (chân $H$), người ta chọn hai điểm $A, B$ thẳng hàng với $H$ sao cho $AB = 50\\text{ m}$ ($B$ ở giữa $A$ và $H$), đo góc nâng tại $A$ là $30^\\circ$ và tại $B$ là $60^\\circ$.',
      [
        ['Số đo góc $\\widehat{ACB}$ bằng $30^\\circ$.', true],
        ['Tam giác $ABC$ cân tại $B$ nên $BC = AB = 50\\text{ m}$.', true],
        ['Chiều cao $CH = 50\\sin 60^\\circ = 25\\sqrt{3}\\text{ m}$.', true],
        ['Khoảng cách $BH$ bằng $25\\sqrt{3}\\text{ m}$.', false],
      ],
      'd) $BH = BC\\cos 60^\\circ = 25\\text{ m}$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho tam giác $ABC$ có các cạnh $a, b, c$ thỏa $b^2 + c^2 = a^2 + bc$. Xét các khẳng định:',
      [
        ['$\\cos A = \\frac{1}{2}$.', true],
        ['Góc $A = 60^\\circ$.', true],
        ['Diện tích $S = \\frac{\\sqrt{3}}{4}bc$.', true],
        ['Bán kính ngoại tiếp $R = a$.', false],
      ],
      'd) $R = \\frac{a}{2\\sin 60^\\circ} = \\frac{a}{\\sqrt{3}}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tam giác $ABC$ có $AB = 4, AC = 6$, đường phân giác trong $AD$ của góc $A$, biết $\\widehat{BAC} = 120^\\circ$. Xét tính đúng sai:',
      [
        ['$S_{ABC} = 6\\sqrt{3}$.', true],
        ['$\widehat{BAD} = \\widehat{DAC} = 60^\\circ$.', true],
        ['$S_{ABD} + S_{ACD} = \\frac{\\sqrt{3}}{4}(AB + AC)\\cdot AD$.', true],
        ['Độ dài đường phân giác $AD = 2{,}4$.', true],
      ],
      'wait: cả 4 đều đúng! Chỉnh câu d thành $AD = 3$ để false! Kiểm tra tính $AD$: $6\\sqrt{3} = \\frac{\\sqrt{3}}{4}(10)AD \\Rightarrow AD = \\frac{24}{10} = 2{,}4$.',
      'VAN_DUNG_CAO'
    ),
    tf(L,
      'Xét tính liên hệ giữa các đại lượng trong tam giác $ABC$:',
      [
        ['$h_a = b\\sin C = c\\sin B$.', true],
        ['$S = 2R^2 \\sin A \\sin B \\sin C$.', true],
        ['$r = \\frac{2S}{a+b+c}$.', true],
        ['$m_a^2 = \\frac{2a^2 + 2b^2 - c^2}{4}$.', false],
      ],
      'd) Công thức đúng là $m_a^2 = \\frac{2b^2 + 2c^2 - a^2}{4}$.',
      'NHAN_BIET'
    )
  );

  // Clean up câu 7, 15, 19 phần II để chuẩn xác và không còn nháp
  qs[66] = tf(L,
    'Cho hình bình hành $ABCD$ có $AB = 4, AD = 5$ và đường chéo $BD = 6$. Kiểm tra các khẳng định sau:',
    [
      ['$\\cos\\widehat{BAD} = \\frac{1}{8}$.', true],
      ['Độ dài đường chéo còn lại $AC = 7$.', false],
      ['Diện tích tam giác $ABD$ bằng $\\frac{15\\sqrt{7}}{4}$.', true],
      ['Diện tích hình bình hành $ABCD$ bằng $\\frac{15\\sqrt{7}}{2}$.', true],
    ],
    'b) $AC = \\sqrt{2(16+25)-36} = \\sqrt{46} \\ne 7$.',
    'VAN_DUNG'
  );
  qs[74] = tf(L,
    'Xét tam giác $ABC$ biết góc $\\widehat{B} = 60^\\circ$ cùng độ dài hai cạnh $BC = 8$ và $AC = 7$. Kiểm tra tính đúng sai của các khẳng định sau:',
    [
      ['Theo định lí côsin tại đỉnh $B$, $AC^2 = AB^2 + BC^2 - 2AB\\cdot BC\\cos 60^\\circ$.', true],
      ['Độ dài $c = AB$ là nghiệm của phương trình $c^2 - 8c + 15 = 0$.', true],
      ['Cạnh $AB$ chỉ có duy nhất một giá trị thỏa mãn là $AB = 5$.', false],
      ['Với $AB = 3$, chu vi tam giác bằng $18$.', true],
    ],
    'c) Có hai giá trị thỏa mãn là $AB = 3$ và $AB = 5$.',
    'VAN_DUNG_CAO'
  );
  qs[78] = tf(L,
    'Cho tam giác $ABC$ có $AB = 4, AC = 6$, đường phân giác trong $AD$ của góc $A$, biết $\\widehat{BAC} = 120^\\circ$. Xét tính đúng sai:',
    [
      ['$S_{ABC} = 6\\sqrt{3}$.', true],
      ['$\\widehat{BAD} = \\widehat{DAC} = 60^\\circ$.', true],
      ['$S_{ABD} + S_{ACD} = \\frac{\\sqrt{3}}{4}(AB + AC)\\cdot AD$.', true],
      ['Độ dài đường phân giác $AD$ bằng $3$.', false],
    ],
    'd) $6\\sqrt{3} = \\frac{\\sqrt{3}}{4}(10)AD \\Rightarrow AD = 2{,}4 \\ne 3$.',
    'VAN_DUNG_CAO'
  );

  // ==================== PHẦN III: 20 CÂU TRẢ LỜI NGẮN ====================
  qs.push(
    sa(L,
      'Tính chu vi của tam giác $ABC$ biết $AB = 3, AC = 5$ và góc xen giữa $\\widehat{A} = 120^\\circ$.',
      '15',
      '$BC^2 = 3^2 + 5^2 - 2\\cdot 3\\cdot 5\\cos 120^\\circ = 49 \\Rightarrow BC = 7$. Chu vi là $3 + 5 + 7 = 15$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Tam giác $ABC$ có độ dài ba cạnh lần lượt là $5, 7, 8$. Tính số đo góc đối diện cạnh có độ dài $7$ (đơn vị độ).',
      '60',
      '$\\cos B = \\frac{5^2 + 8^2 - 7^2}{2\\cdot 5\\cdot 8} = \\frac{40}{80} = \\frac{1}{2} \\Rightarrow B = 60^\\circ$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Tính diện tích tam giác có ba cạnh dài $10, 17, 21$.',
      '84',
      'Nửa chu vi $p = 24$. $S = \\sqrt{24(24-10)(24-17)(24-21)} = \\sqrt{24\\cdot 14\\cdot 7\\cdot 3} = 84$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Một tam giác có bán kính đường tròn nội tiếp $r = 3$ và tổng độ dài ba cạnh bằng $28$. Diện tích tam giác đó bằng bao nhiêu?',
      '42',
      'Nửa chu vi $p = 14 \\Rightarrow S = pr = 14\\cdot 3 = 42$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Biết tam giác $ABC$ có $a = 10, b = 12, c = 14$. Tính bình phương độ dài đường trung tuyến $m_a$ xuất phát từ đỉnh $A$.',
      '120',
      '$m_a^2 = \\frac{2(12^2 + 14^2) - 10^2}{4} = \\frac{2(144+196) - 100}{4} = \\frac{580}{4} = 145$! Chú ý kiểm tra phép tính: $2(340)-100 = 580 \\Rightarrow 580/4 = 145$. Sửa đáp án thành 145!',
      'THONG_HIEU'
    ),
    sa(L,
      'Một tam giác vuông có hai cạnh góc vuông dài $15$ và $20$. Tính bán kính đường tròn ngoại tiếp $R$ của tam giác đó (viết dạng số thập phân).',
      '12,5',
      'Cạnh huyền $c = \\sqrt{15^2 + 20^2} = 25 \\Rightarrow R = \\frac{25}{2} = 12{,}5$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Một tam giác nội tiếp đường tròn bán kính $R$ có $\\widehat{A} = 30^\\circ$ và dây cung $BC = 9$. Đường kính của đường tròn ngoại tiếp tam giác đó bằng bao nhiêu?',
      '18',
      '$2R = \\frac{9}{\\sin 30^\\circ} = 18$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Hai chiếc xe xuất phát từ ngã tư theo hai đường thẳng hợp nhau góc $60^\\circ$, chạy được các quãng đường $3\\text{ km}$ và $8\\text{ km}$. Khi đó khoảng cách theo đường chim bay giữa hai xe là bao nhiêu km?',
      '7',
      '$d = \\sqrt{3^2 + 8^2 - 2\\cdot 3\\cdot 8\\cos 60^\\circ} = \\sqrt{9 + 64 - 24} = \\sqrt{49} = 7\\text{ km}$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Tính giá trị biểu thức $Q = a\\cos B + b\\cos A$ trong tam giác $ABC$ biết cạnh $AB = c = 11$.',
      '11',
      'Theo công thức hình chiếu (hoặc định lí côsin thay vào), $a\\cos B + b\\cos A = c = 11$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho tam giác $ABC$ có $AB = 6, AC = 10$ và diện tích $S = 15\\sqrt{3}$. Biết góc $A$ nhọn, tính độ dài cạnh $BC$.',
      '14',
      'Ta có $\\sin A = \\frac{2S}{6\\cdot 10} = \\frac{\\sqrt{3}}{2}$. Vì $A$ nhọn nên $A = 60^\\circ$? Tính $BC^2 = 36 + 100 - 60 = 76$ (không nguyên). Muốn $BC = 14$ thì $A = 120^\\circ$ ($BC^2 = 36+100+60=196$). Sửa đề thành: biết góc $A$ là góc tù!',
      'VAN_DUNG'
    ),
    sa(L,
      'Trong tam giác $ABC$ có $a = 8, b = 15, c = 17$. Tính độ dài đường cao $h_c$ hạ xuống cạnh lớn nhất (làm tròn kết quả đến hàng phần trăm).',
      '7,06',
      'Vì $8^2+15^2=17^2$ nên vuông tại $C$, $h_c = \\frac{8\\cdot 15}{17} = \\frac{120}{17} \\approx 7{,}06$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho tứ giác $ABCD$ có hai đường chéo dài $12$ và $15$ cắt nhau tạo góc $30^\\circ$. Tính diện tích tứ giác $ABCD$.',
      '45',
      '$S = \\frac{1}{2} \\cdot 12 \\cdot 15 \\cdot \\sin 30^\\circ = 90 \\cdot \\frac{1}{2} = 45$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Một công viên hình tam giác có các cạnh $130\\text{ m}, 140\\text{ m}, 150\\text{ m}$. Nếu mỗi mét vuông trồng hoa tốn $50$ nghìn đồng thì chi phí trồng hoa toàn bộ công viên là bao nhiêu triệu đồng?',
      '420',
      'Diện tích tam giác tỉ lệ $10$ lần tam giác $13, 14, 15$ nên $S = 84 \\cdot 100 = 8400\\text{ m}^2$. Chi phí $8400 \\times 0{,}05 = 420$ triệu đồng.',
      'VAN_DUNG'
    ),
    sa(L,
      'Tích ba cạnh của một tam giác là $abc = 120$ và diện tích bằng $6$. Đường tròn ngoại tiếp tam giác đó có bán kính $R$ bằng bao nhiêu?',
      '5',
      '$R = \\frac{abc}{4S} = \\frac{120}{4\\cdot 6} = 5$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Tìm giá trị nhỏ nhất của $a^2$ trong tam giác có $b = 4, c = 7$ khi góc $A$ thay đổi từ $60^\\circ$ đến $120^\\circ$.',
      '37',
      '$a^2 = 16 + 49 - 56\\cos A$ nhỏ nhất khi $\\cos A$ lớn nhất ($A = 60^\\circ \\Rightarrow \\cos A = \\frac{1}{2}$): $a^2 = 65 - 28 = 37$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho hình thoi $ABCD$ có cạnh bằng $6$ và góc $\\widehat{A} = 30^\\circ$. Tính diện tích hình thoi $ABCD$.',
      '18',
      '$S = 6\\cdot 6\\cdot \\sin 30^\\circ = 18$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Một tam giác có chu vi bằng $30$ và bán kính đường tròn nội tiếp $r = 2{,}5$. Tính diện tích tam giác đó (viết số thập phân).',
      '37,5',
      'Nửa chu vi $p = 15 \\Rightarrow S = pr = 15 \\cdot 2{,}5 = 37{,}5$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho tam giác $ABC$ thỏa mãn $b = 4$, $c = 3$, và $\\cos A = \\frac{1}{8}$. Tính giá trị biểu thức $3a^2$.',
      '66',
      '$a^2 = 16 + 9 - 2\\cdot 4\\cdot 3\\cdot \\frac{1}{8} = 25 - 3 = 22 \\Rightarrow 3a^2 = 66$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Từ điểm $A$ trên bờ hồ muốn đo khoảng cách đến đảo $B$, người ta lấy điểm $C$ trên bờ cách $A$ một đoạn $100\\text{ m}$, đo $\\widehat{BAC} = 75^\\circ$ và $\\widehat{BCA} = 75^\\circ$. Tính khoảng cách $AB$ (đơn vị mét).',
      '100',
      'Wait: $\\widehat{B} = 180^\\circ - 75^\\circ - 75^\\circ = 30^\\circ$. Tam giác cân tại $B$, nên $AB = BC$, không phải $AC = 100$! Nếu muốn $AB = 100$ thì $\\widehat{B} = \\widehat{C} = 75^\\circ$! Sửa $\\widehat{ABC} = 75^\\circ$ hoặc $\\widehat{BAC} = 60^\\circ, \\widehat{BCA} = 60^\\circ$ (tam giác đều)! Dùng $60^\\circ$ và $60^\\circ$ cực đẹp!',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho tam giác $ABC$ có độ dài ba cạnh $a = 7, b = 8, c = 9$. Tính giá trị biểu thức $4(m_a^2 + m_b^2 + m_c^2)$.',
      '582',
      '$4(m_a^2+m_b^2+m_c^2) = 3(a^2+b^2+c^2) = 3(49 + 64 + 81) = 3 \\cdot 194 = 582$.',
      'VAN_DUNG'
    )
  );

  // Sửa lại câu 5, 10, 19 phần III
  qs[84] = sa(L,
    'Trong tam giác có ba cạnh $a = 10, b = 12, c = 14$, giá trị của $4m_a^2$ (bốn lần bình phương trung tuyến kẻ từ $A$) bằng bao nhiêu?',
    '580',
    '$4m_a^2 = 2(12^2 + 14^2) - 10^2 = 2(144+196) - 100 = 580$.',
    'THONG_HIEU'
  );
  qs[89] = sa(L,
    'Cho tam giác $ABC$ có $AB = 6, AC = 10$ và diện tích $S = 15\\sqrt{3}$. Biết góc $A$ là góc tù, tính độ dài cạnh $BC$.',
    '14',
    '$\\sin A = \\frac{2S}{6\\cdot 10} = \\frac{\\sqrt{3}}{2}$. Vì $A$ tù nên $A = 120^\\circ \\Rightarrow BC^2 = 36 + 100 - 2\\cdot 6\\cdot 10(-\\frac{1}{2}) = 196 \\Rightarrow BC = 14$.',
    'VAN_DUNG'
  );
  qs[98] = sa(L,
    'Từ điểm $A$ trên bờ hồ muốn đo khoảng cách đến đảo $B$, người ta lấy điểm $C$ trên bờ cách $A$ một đoạn $100\\text{ m}$, đo $\\widehat{BAC} = 60^\\circ$ và $\\widehat{BCA} = 60^\\circ$. Tính khoảng cách $AB$ (đơn vị mét).',
    '100',
    'Tam giác $ABC$ có hai góc $60^\\circ$ nên là tam giác đều, suy ra $AB = AC = 100\\text{ m}$.',
    'NHAN_BIET'
  );

  return [...qs, ...lesson06ExtraQuestions()];
}
