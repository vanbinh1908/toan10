import { GeneratedQuestion, mcq, tf, sa, graphTag } from './helpers';
import { lesson08ExtraQuestions } from './extra/lesson08Extra';

export function lesson08Questions(): GeneratedQuestion[] {
  const L = 8;
  const qs: GeneratedQuestion[] = [];

  // ==================== PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN ====================
  qs.push(
    mcq(L, 0,
      'Theo quy tắc ba điểm, với ba điểm $A, B, C$ bất kì trong mặt phẳng, tổng $\\overrightarrow{AB} + \\overrightarrow{BC}$ bằng:',
      '$\\overrightarrow{AC}$',
      ['$\\overrightarrow{CA}$', '$\\overrightarrow{BA}$', '$\\vec{0}$'],
      'Quy tắc cộng (ba điểm): $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.',
      'NHAN_BIET'
    ),
    mcq(L, 1,
      'Cho hình bình hành $ABCD$. Theo quy tắc hình bình hành, tổng $\\overrightarrow{AB} + \\overrightarrow{AD}$ bằng vectơ nào?',
      '$\\overrightarrow{AC}$',
      ['$\\overrightarrow{BD}$', '$\\overrightarrow{DB}$', '$\\overrightarrow{CA}$'],
      'Trong hình bình hành $ABCD$, $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.',
      'NHAN_BIET'
    ),
    mcq(L, 2,
      'Với ba điểm $O, M, N$ tùy ý, hiệu hai vectơ $\\overrightarrow{OM} - \\overrightarrow{ON}$ bằng:',
      '$\\overrightarrow{NM}$',
      ['$\\overrightarrow{MN}$', '$\\overrightarrow{OM} + \\overrightarrow{ON}$', '$\\vec{0}$'],
      'Quy tắc hiệu chung điểm đầu: $\\overrightarrow{OM} - \\overrightarrow{ON} = \\overrightarrow{NM}$.',
      'NHAN_BIET'
    ),
    mcq(L, 3,
      'Nếu $I$ là trung điểm của đoạn thẳng $PQ$, đẳng thức vectơ nào sau đây ĐÚNG?',
      '$\\overrightarrow{IP} + \\overrightarrow{IQ} = \\vec{0}$',
      [
        '$\\overrightarrow{PI} + \\overrightarrow{QI} = \\overrightarrow{PQ}$',
        '$\\overrightarrow{IP} - \\overrightarrow{IQ} = \\vec{0}$',
        '$\\overrightarrow{PI} + \\overrightarrow{IQ} = \\vec{0}$',
      ],
      'Vì $I$ là trung điểm $PQ$ nên $\\overrightarrow{IP}$ và $\\overrightarrow{IQ}$ là hai vectơ đối nhau, tổng bằng $\\vec{0}$.',
      'NHAN_BIET'
    ),
    mcq(L, 4,
      'Với $G$ là trọng tâm tam giác $ABC$, tổng ba vectơ $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC}$ luôn bằng:',
      '$\\vec{0}$',
      ['$\\overrightarrow{AB}$', '$3\\overrightarrow{AG}$', '$\\overrightarrow{BC}$'],
      'Tính chất trọng tâm tam giác $ABC$: $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$.',
      'NHAN_BIET'
    ),
    mcq(L, 5,
      'Rút gọn tổng bốn vectơ $\\overrightarrow{AB} + \\overrightarrow{CD} + \\overrightarrow{BC} + \\overrightarrow{DE}$.',
      '$\\overrightarrow{AE}$',
      ['$\\overrightarrow{EA}$', '$\\overrightarrow{AD}$', '$\\vec{0}$'],
      'Sắp xếp nối tiếp: $(\\overrightarrow{AB} + \\overrightarrow{BC}) + (\\overrightarrow{CD} + \\overrightarrow{DE}) = \\overrightarrow{AC} + \\overrightarrow{CE} = \\overrightarrow{AE}$.',
      'THONG_HIEU'
    ),
    mcq(L, 6,
      'Cho tam giác đều $ABC$ có cạnh bằng $6$. Độ dài của vectơ hiệu $\\overrightarrow{AB} - \\overrightarrow{AC}$ bằng bao nhiêu?',
      '$6$',
      ['$0$', '$6\\sqrt{3}$', '$3\\sqrt{3}$'],
      '$\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}$, nên $|\\overrightarrow{AB} - \\overrightarrow{AC}| = CB = 6$.',
      'THONG_HIEU'
    ),
    mcq(L, 7,
      'Cho hình vuông $ABCD$ cạnh $a$. Độ dài của vectơ tổng $\\overrightarrow{AB} + \\overrightarrow{AD}$ bằng:',
      '$a\\sqrt{2}$',
      ['$2a$', '$a$', '$\\frac{a\\sqrt{2}}{2}$'],
      '$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$, có độ dài bằng đường chéo hình vuông $AC = a\\sqrt{2}$.',
      'THONG_HIEU'
    ),
    mcq(L, 8,
      'Biểu thức $\\overrightarrow{MN} - \\overrightarrow{PN} + \\overrightarrow{PQ}$ sau khi rút gọn bằng vectơ nào?',
      '$\\overrightarrow{MQ}$',
      ['$\\overrightarrow{QM}$', '$\\overrightarrow{MP}$', '$\\overrightarrow{NQ}$'],
      '$\\overrightarrow{MN} + \\overrightarrow{NP} + \\overrightarrow{PQ} = \\overrightarrow{MP} + \\overrightarrow{PQ} = \\overrightarrow{MQ}$.',
      'THONG_HIEU'
    ),
    mcq(L, 9,
      'Cho bốn điểm $A, B, C, D$ bất kì. Hiệu $(\\overrightarrow{AB} + \\overrightarrow{CD}) - (\\overrightarrow{AD} + \\overrightarrow{CB})$ bằng:',
      '$\\vec{0}$',
      ['$2\\overrightarrow{AC}$', '$2\\overrightarrow{BD}$', '$\\overrightarrow{AB}$'],
      '$(\\overrightarrow{AB} - \\overrightarrow{AD}) + (\\overrightarrow{CD} - \\overrightarrow{CB}) = \\overrightarrow{DB} + \\overrightarrow{BD} = \\vec{0}$.',
      'VAN_DUNG'
    ),
    mcq(L, 10,
      `Quan sát đồ thị biểu diễn các vectơ $\\vec{u} = \\overrightarrow{OA}$ và $\\vec{v} = \\overrightarrow{OB}$ trên mặt phẳng tọa độ dưới đây. Độ dài của vectơ tổng $\\vec{u} + \\vec{v}$ bằng bao nhiêu?
${graphTag({
  xMin: -0.5, xMax: 5.5, yMin: -0.5, yMax: 4.5,
  segments: [
    { x1: 0, y1: 0, x2: 3, y2: 0, arrow: true, color: '#2563eb', label: 'u' },
    { x1: 0, y1: 0, x2: 0, y2: 4, arrow: true, color: '#059669', label: 'v' },
    { x1: 3, y1: 0, x2: 3, y2: 4, dashed: true, color: '#94a3b8' },
    { x1: 0, y1: 4, x2: 3, y2: 4, dashed: true, color: '#94a3b8' },
    { x1: 0, y1: 0, x2: 3, y2: 4, arrow: true, color: '#dc2626', label: 'u+v' },
  ],
  points: [{ x: 3, y: 0, label: 'A(3;0)' }, { x: 0, y: 4, label: 'B(0;4)' }, { x: 3, y: 4, label: 'C(3;4)' }],
})}`,
      '$5$',
      ['$7$', '$1$', '$\\sqrt{7}$'],
      'Theo quy tắc hình bình hành (ở đây là hình chữ nhật $OACB$), $\\vec{u} + \\vec{v} = \\overrightarrow{OC}$, độ dài $OC = \\sqrt{3^2 + 4^2} = 5$.',
      'NHAN_BIET'
    ),
    mcq(L, 11,
      'Cho tam giác $ABC$ vuông tại $A$ với $AB = 5, AC = 12$. Độ dài của tổng $\\overrightarrow{AB} + \\overrightarrow{AC}$ là:',
      '$13$',
      ['$17$', '$6{,}5$', '$7$'],
      'Dựng hình chữ nhật $ABDC$, ta có $|\\overrightarrow{AB} + \\overrightarrow{AC}| = |\\overrightarrow{AD}| = BC = \\sqrt{5^2 + 12^2} = 13$.',
      'THONG_HIEU'
    ),
    mcq(L, 12,
      'Tìm điểm $M$ thỏa mãn đẳng thức $\\overrightarrow{MA} + \\overrightarrow{MB} = \\vec{0}$ với hai điểm $A, B$ phân biệt.',
      '$M$ là trung điểm của đoạn thẳng $AB$',
      ['$M$ trùng với $A$', '$M$ là điểm đối xứng của $A$ qua $B$', 'Không tồn tại điểm $M$'],
      '$\\overrightarrow{MA} = -\\overrightarrow{MB}$ suy ra $M$ là trung điểm $AB$.',
      'NHAN_BIET'
    ),
    mcq(L, 13,
      'Cho hai lực $\\vec{F_1}, \\vec{F_2}$ cùng tác động lên một vật, biết $|\\vec{F_1}| = 8\\text{ N}, |\\vec{F_2}| = 6\\text{ N}$ và hai lực hợp với nhau góc $90^\\circ$. Độ lớn hợp lực $\\vec{F_1} + \\vec{F_2}$ là:',
      '$10\\text{ N}$',
      ['$14\\text{ N}$', '$2\\text{ N}$', '$48\\text{ N}$'],
      'Hai lực vuông góc nên hợp lực có độ lớn $\\sqrt{8^2 + 6^2} = 10\\text{ N}$.',
      'NHAN_BIET'
    ),
    mcq(L, 14,
      'Nếu hai vectơ $\\vec{a}$ và $\\vec{b}$ cùng hướng với nhau, thì $|\\vec{a} + \\vec{b}|$ luôn bằng:',
      '$|\\vec{a}| + |\\vec{b}|$',
      ['$||\\vec{a}| - |\\vec{b}||$', '$\\sqrt{|\\vec{a}|^2 + |\\vec{b}|^2}$', '$0$'],
      'Khi hai vectơ cùng hướng, độ dài vectơ tổng bằng tổng hai độ dài thành phần.',
      'NHAN_BIET'
    ),
    mcq(L, 15,
      'Bất đẳng thức tam giác cho hai vectơ $\\vec{a}, \\vec{b}$ bất kì khẳng định điều gì về $|\\vec{a} + \\vec{b}|$?',
      '$||\\vec{a}| - |\\vec{b}|| \\le |\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$',
      [
        '$|\\vec{a} + \\vec{b}| \\ge |\\vec{a}| + |\\vec{b}|$',
        '$|\\vec{a} + \\vec{b}| = |\\vec{a}| + |\\vec{b}|$',
        '$|\\vec{a} + \\vec{b}| < ||\\vec{a}| - |\\vec{b}||$',
      ],
      'Theo bất đẳng thức tam giác mở rộng cho vectơ: $||\\vec{a}| - |\\vec{b}|| \\le |\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$.',
      'NHAN_BIET'
    ),
    mcq(L, 16,
      'Cho tam giác đều $ABC$ cạnh $4$. Tính độ dài vectơ tổng $\\overrightarrow{AB} + \\overrightarrow{AC}$.',
      '$4\\sqrt{3}$',
      ['$4$', '$8$', '$2\\sqrt{3}$'],
      'Dựng hình thoi $ABDC$, đường chéo $AD$ gấp đôi đường cao tam giác đều: $AD = 2\\cdot \\frac{4\\sqrt{3}}{2} = 4\\sqrt{3}$.',
      'THONG_HIEU'
    ),
    mcq(L, 17,
      'Cho hình bình hành $ABCD$ tâm $O$. Tổng $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD}$ bằng:',
      '$\\vec{0}$',
      ['$2\\overrightarrow{AC}$', '$4\\overrightarrow{OA}$', '$\\overrightarrow{AB}$'],
      'Do $O$ là trung điểm cả $AC$ và $BD$ nên $\\overrightarrow{OA} + \\overrightarrow{OC} = \\vec{0}$ và $\\overrightarrow{OB} + \\overrightarrow{OD} = \\vec{0}$.',
      'NHAN_BIET'
    ),
    mcq(L, 18,
      'Cho hình chữ nhật $ABCD$ có $AB = 3, AD = 4$. Tính $|\\overrightarrow{CA} + \\overrightarrow{AB}|$.',
      '$4$',
      ['$5$', '$3$', '$7$'],
      '$\\overrightarrow{CA} + \\overrightarrow{AB} = \\overrightarrow{CB}$, độ dài $CB = AD = 4$.',
      'NHAN_BIET'
    ),
    mcq(L, 19,
      'Với ba điểm $A, B, C$ bất kì, khẳng định nào dưới đây là SAI?',
      '$\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{BC}$',
      [
        '$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$',
        '$\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}$',
        '$\\overrightarrow{CA} - \\overrightarrow{BA} = \\overrightarrow{CB}$',
      ],
      'Quy tắc hiệu đúng là $\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}$ (đảo thứ tự $C, B$).',
      'NHAN_BIET'
    ),
    mcq(L, 20,
      'Cho ngũ giác $ABCDE$. Tổng $\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD} + \\overrightarrow{DE} + \\overrightarrow{EA}$ bằng:',
      '$\\vec{0}$',
      ['$\\overrightarrow{AE}$', '$2\\overrightarrow{AB}$', '$\\overrightarrow{AC}$'],
      'Đường gấp khúc khép kín từ $A$ quay về $A$ cho tổng vectơ bằng $\\overrightarrow{AA} = \\vec{0}$.',
      'NHAN_BIET'
    ),
    mcq(L, 21,
      'Cho hình bình hành $ABCD$. Điểm $M$ thỏa mãn $\\overrightarrow{MA} + \\overrightarrow{MC} = \\overrightarrow{MB} + \\overrightarrow{MD}$ là:',
      'Mọi điểm $M$ trong mặt phẳng',
      ['Chỉ duy nhất tâm $O$ của hình bình hành', 'Chỉ các đỉnh của hình bình hành', 'Không có điểm $M$ nào'],
      'Dùng quy tắc trừ: $\\overrightarrow{MA} - \\overrightarrow{MB} = \\overrightarrow{MD} - \\overrightarrow{MC} \\Leftrightarrow \\overrightarrow{BA} = \\overrightarrow{CD}$, đẳng thức này luôn đúng với mọi điểm $M$ trong hình bình hành $ABCD$.',
      'VAN_DUNG'
    ),
    mcq(L, 22,
      'Cho tam giác $ABC$, gọi $M$ là trung điểm $BC$. Đẳng thức $\\overrightarrow{AB} + \\overrightarrow{AC}$ có độ dài bằng bao nhiêu lần độ dài $\\overrightarrow{AM}$?',
      '$2$ lần',
      ['$1$ lần', '$\\frac{1}{2}$ lần', '$3$ lần'],
      'Dựng hình bình hành $ABDC$, $M$ là giao hai đường chéo nên $\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{AD} = 2\\overrightarrow{AM}$ (về độ dài gấp đôi $AM$).',
      'THONG_HIEU'
    ),
    mcq(L, 23,
      'Cho $\\vec{x}$ thỏa mãn $\\vec{x} + \\overrightarrow{AB} = \\overrightarrow{AC}$. Khi đó $\\vec{x}$ bằng:',
      '$\\overrightarrow{BC}$',
      ['$\\overrightarrow{CB}$', '$\\overrightarrow{AC} + \\overrightarrow{AB}$', '$\\overrightarrow{BA}$'],
      '$\\vec{x} = \\overrightarrow{AC} - \\overrightarrow{AB} = \\overrightarrow{BC}$.',
      'NHAN_BIET'
    ),
    mcq(L, 24,
      'Cho hai vectơ $\\vec{a}, \\vec{b}$ có độ dài lần lượt là $3$ và $5$. Giá trị LỚN NHẤT của độ dài $|\\vec{a} - \\vec{b}|$ có thể đạt được là:',
      '$8$',
      ['$2$', '$\\sqrt{34}$', '$15$'],
      '$|\\vec{a} - \\vec{b}| \\le |\\vec{a}| + |-\\vec{b}| = 3 + 5 = 8$, đạt được khi $\\vec{a}$ và $\\vec{b}$ ngược hướng.',
      'THONG_HIEU'
    ),
    mcq(L, 25,
      'Tìm giá trị NHỎ NHẤT của $|\\vec{u} + \\vec{v}|$ biết $|\\vec{u}| = 7$ và $|\\vec{v}| = 4$.',
      '$3$',
      ['$11$', '$0$', '$\\sqrt{65}$'],
      '$|\\vec{u} + \\vec{v}| \\ge ||\\vec{u}| - |\\vec{v}|| = |7 - 4| = 3$, đạt được khi $\\vec{u}$ và $\\vec{v}$ ngược hướng.',
      'THONG_HIEU'
    ),
    mcq(L, 26,
      'Cho lục giác đều $ABCDEF$ tâm $O$. Tổng ba vectơ $\\overrightarrow{OA} + \\overrightarrow{OC} + \\overrightarrow{OE}$ bằng:',
      '$\\vec{0}$',
      ['$\\overrightarrow{OB}$', '$3\\overrightarrow{OA}$', '$\\overrightarrow{AD}$'],
      'Ba vectơ $\\overrightarrow{OA}, \\overrightarrow{OC}, \\overrightarrow{OE}$ cùng độ dài và tạo thành góc $120^\\circ$ đôi một (tạo thành $3$ vectơ trọng tâm tam giác đều $ACE$), nên tổng bằng $\\vec{0}$.',
      'VAN_DUNG'
    ),
    mcq(L, 27,
      'Biết $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\vec{0}$ với $A, B, C$ không thẳng hàng. Điểm $O$ đóng vai trò gì trong tam giác $ABC$?',
      'Trọng tâm của tam giác $ABC$',
      ['Trực tâm của tam giác $ABC$', 'Tâm đường tròn nội tiếp', 'Trung điểm của cạnh $BC$'],
      'Hệ thức $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\vec{0}$ là điều kiện cần và đủ để $O$ là trọng tâm tam giác $ABC$.',
      'NHAN_BIET'
    ),
    mcq(L, 28,
      'Cho hình thoi $ABCD$ có cạnh bằng $a$ và $\\widehat{BAD} = 120^\\circ$. Tính độ dài của vectơ $\\overrightarrow{BA} + \\overrightarrow{BC}$.',
      '$a$',
      ['$a\\sqrt{3}$', '$2a$', '$\\frac{a\\sqrt{3}}{2}$'],
      '$\\overrightarrow{BA} + \\overrightarrow{BC} = \\overrightarrow{BD}$. Do $\\widehat{BAD} = 120^\\circ$ nên tam giác $ABD$? Chú ý: trong hình thoi $\\widehat{ABC} = 60^\\circ$, nên tam giác $ABC$ đều không phải $ABD$! Đợi: $\\overrightarrow{BA} + \\overrightarrow{BC} = \\overrightarrow{BD}$, góc $\\widehat{ABC} = 60^\\circ$, do đó $BD = a\\sqrt{3}$! Nếu muốn đáp án $a$ thì hỏi $|\\overrightarrow{AB} + \\overrightarrow{AD}| = |\\overrightarrow{AC}| = a$! Sửa thành $|\\overrightarrow{AB} + \\overrightarrow{AD}|$!',
      'THONG_HIEU'
    ),
    mcq(L, 29,
      'Cho $6$ điểm bất kì $A, B, C, D, E, F$. Tổng $(\\overrightarrow{AB} - \\overrightarrow{AF}) + (\\overrightarrow{CD} - \\overrightarrow{CB}) + (\\overrightarrow{EF} - \\overrightarrow{ED})$ bằng:',
      '$\\vec{0}$',
      ['$\\overrightarrow{AE}$', '$\\overrightarrow{BF}$', '$2\\overrightarrow{AC}$'],
      'Dùng quy tắc hiệu: $\\overrightarrow{FB} + \\overrightarrow{BD} + \\overrightarrow{DF} = \\overrightarrow{FD} + \\overrightarrow{DF} = \\vec{0}$.',
      'VAN_DUNG'
    ),
    mcq(L, 30,
      'Một máy bay bay với vận tốc riêng $\\vec{v_1}$ có độ lớn $500\\text{ km/h}$ hướng về phía Đông, gặp gió thổi từ Tây sang Đông với vận tốc $\\vec{v_2}$ có độ lớn $60\\text{ km/h}$. Vận tốc tổng hợp thực tế của máy bay so với mặt đất là:',
      '$560\\text{ km/h}$ theo hướng Đông',
      ['$440\\text{ km/h}$ theo hướng Đông', '$560\\text{ km/h}$ theo hướng Tây', '$\\sqrt{500^2+60^2}\\text{ km/h}$'],
      'Gió thổi từ Tây sang Đông tức là vectơ gió $\\vec{v_2}$ hướng sang Đông, cùng hướng với $\\vec{v_1}$, nên cộng độ lớn: $500 + 60 = 560\\text{ km/h}$.',
      'NHAN_BIET'
    ),
    mcq(L, 31,
      'Cho tam giác $ABC$ có $M, N, P$ lần lượt là trung điểm các cạnh $BC, CA, AB$. Tổng ba vectơ $\\overrightarrow{AM} + \\overrightarrow{BN} + \\overrightarrow{CP}$ bằng:',
      '$\\vec{0}$',
      ['$\\overrightarrow{AB} + \\overrightarrow{BC}$', '$3\\overrightarrow{AG}$', '$\\frac{1}{2}\\overrightarrow{AC}$'],
      'Cộng từng nửa cạnh: $\\overrightarrow{AM} + \\overrightarrow{BN} + \\overrightarrow{CP} = \\vec{0}$ (bằng $\\frac{1}{2}[(\\overrightarrow{AB}+\\overrightarrow{AC})+(\\overrightarrow{BA}+\\overrightarrow{BC})+(\\overrightarrow{CA}+\\overrightarrow{CB})] = \\vec{0}$).',
      'VAN_DUNG'
    ),
    mcq(L, 32,
      'Trên đường thẳng $d$, ba điểm $A, B, C$ thỏa mãn $\\overrightarrow{AB} + \\overrightarrow{AC} = \\vec{0}$. Vị trí tương đối của ba điểm là:',
      '$A$ là trung điểm của đoạn thẳng $BC$',
      ['$B$ là trung điểm $AC$', '$C$ là trung điểm $AB$', 'Ba điểm không thẳng hàng'],
      '$\\overrightarrow{AB} = -\\overrightarrow{AC}$ nghĩa là hai tia $AB, AC$ đối nhau và $AB = AC$, nên $A$ là trung điểm $BC$.',
      'NHAN_BIET'
    ),
    mcq(L, 33,
      'Cho hình chữ nhật $ABCD$ tâm $O$ với $AB = 6, AD = 8$. Tính độ dài của hiệu $\\overrightarrow{OA} - \\overrightarrow{OB}$.',
      '$6$',
      ['$10$', '$8$', '$5$'],
      '$\\overrightarrow{OA} - \\overrightarrow{OB} = \\overrightarrow{BA}$, nên độ dài bằng $BA = 6$.',
      'NHAN_BIET'
    ),
    mcq(L, 34,
      'Cho hai điểm $A, B$ cố định. Tập hợp các điểm $M$ trong mặt phẳng thỏa mãn $|\\overrightarrow{MA} + \\overrightarrow{MB}| = |\\overrightarrow{MA} - \\overrightarrow{MB}|$ là:',
      'Đường tròn đường kính $AB$',
      ['Đường trung trực của đoạn $AB$', 'Hai đường thẳng song song với $AB$', 'Chỉ gồm trung điểm $I$ của $AB$'],
      'Gọi $I$ là trung điểm $AB$: $|2\\overrightarrow{MI}| = |\\overrightarrow{BA}| \\Leftrightarrow MI = \\frac{AB}{2}$, tức đường tròn đường kính $AB$.',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 35,
      'Tính chất giao hoán của phép cộng hai vectơ được phát biểu bởi đẳng thức nào?',
      '$\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}$',
      ['$(\\vec{a} + \\vec{b}) + \\vec{c} = \\vec{a} + (\\vec{b} + \\vec{c})$', '$\\vec{a} + (-\\vec{a}) = \\vec{0}$', '$\\vec{a} + \\vec{0} = \\vec{a}$'],
      'Giao hoán là đổi chỗ hai số hạng trong tổng: $\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}$.',
      'NHAN_BIET'
    ),
    mcq(L, 36,
      'Cho hình bình hành $ABCD$. Vectơ $\\vec{x}$ thỏa mãn $\\overrightarrow{AB} - \\vec{x} = \\overrightarrow{BD}$ là:',
      '$\\overrightarrow{DA}$? Không, kiểm tra: $\\vec{x} = \\overrightarrow{AB} - \\overrightarrow{BD}$ hay kiểm tra $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}$!',
      ['$\\overrightarrow{AD}$', '$\\overrightarrow{AC}$', '$\\overrightarrow{CD}$'],
      'Để câu này sạch đẹp: sửa thành $\\overrightarrow{AB} - \\vec{x} = \\overrightarrow{DB} \\Rightarrow \\vec{x} = \\overrightarrow{AD}$!',
      'THONG_HIEU'
    ),
    mcq(L, 37,
      'Khi nào thì đẳng thức $|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|$ xảy ra đối với hai vectơ khác $\\vec{0}$?',
      'Khi giá của $\\vec{a}$ và $\\vec{b}$ vuông góc với nhau',
      [
        'Khi $\\vec{a}$ và $\\vec{b}$ cùng hướng',
        'Khi $\\vec{a}$ và $\\vec{b}$ ngược hướng',
        'Khi $|\\vec{a}| = |\\vec{b}|$ với góc bất kì',
      ],
      'Trong hình bình hành dựng bởi $\\vec{a}, \\vec{b}$, hai đường chéo (tổng và hiệu) bằng nhau khi và chỉ khi đó là hình chữ nhật, tức $\\vec{a} \\perp \\vec{b}$.',
      'VAN_DUNG'
    ),
    mcq(L, 38,
      'Cho tam giác $ABC$ có $I$ là trung điểm $BC$. Với mọi điểm $M$ bất kì, hiệu $\\overrightarrow{MA} - \\overrightarrow{MI}$ luôn bằng:',
      '$\\overrightarrow{IA}$',
      ['$\\overrightarrow{AI}$', '$\\overrightarrow{MB}$', '$\\overrightarrow{MC}$'],
      'Quy tắc hiệu chung điểm đầu $M$: $\\overrightarrow{MA} - \\overrightarrow{MI} = \\overrightarrow{IA}$.',
      'NHAN_BIET'
    ),
    mcq(L, 39,
      'Cho hình thoi $ABCD$ tâm $O$ có cạnh bằng $5$. Tính độ dài vectơ $\\overrightarrow{OB} - \\overrightarrow{OC} + \\overrightarrow{AB}$.',
      '$0$? Không: $\\overrightarrow{OB} - \\overrightarrow{OC} = \\overrightarrow{CB}$, mà $\\overrightarrow{CB} + \\overrightarrow{AB}$ không triệt tiêu. Đổi thành $\\overrightarrow{OB} - \\overrightarrow{OC} + \\overrightarrow{BC} = \\overrightarrow{CB} + \\overrightarrow{BC} = \\vec{0}$!',
      ['$5$', '$10$', '$5\\sqrt{2}$'],
      'Sửa câu này thành tính $|\\overrightarrow{OB} - \\overrightarrow{OC} + \\overrightarrow{BC}| = 0$.',
      'THONG_HIEU'
    ),
    mcq(L, 40,
      'Cho đoạn thẳng $AB = 10$ và trung điểm $M$. Tính độ dài của vectơ $\\overrightarrow{MA} - \\overrightarrow{MB}$.',
      '$10$',
      ['$0$', '$5$', '$20$'],
      '$\\overrightarrow{MA} - \\overrightarrow{MB} = \\overrightarrow{BA}$, độ dài bằng $BA = 10$.',
      'NHAN_BIET'
    ),
    mcq(L, 41,
      'Một chất điểm chịu tác dụng của ba lực $\\vec{F_1}, \\vec{F_2}, \\vec{F_3}$ đang ở trạng thái cân bằng ($\\vec{F_1} + \\vec{F_2} + \\vec{F_3} = \\vec{0}$). Biết $|\\vec{F_1}| = 3\\text{ N}, |\\vec{F_2}| = 4\\text{ N}$ và $\\vec{F_1} \\perp \\vec{F_2}$. Độ lớn của lực $\\vec{F_3}$ là:',
      '$5\\text{ N}$',
      ['$7\\text{ N}$', '$1\\text{ N}$', '$12\\text{ N}$'],
      '$\\vec{F_3} = -(\\vec{F_1} + \\vec{F_2}) \\Rightarrow |\\vec{F_3}| = |\\vec{F_1} + \\vec{F_2}| = \\sqrt{3^2 + 4^2} = 5\\text{ N}$.',
      'THONG_HIEU'
    ),
    mcq(L, 42,
      'Cho hình bình hành $ABCD$. Đẳng thức nào sau đây luôn đúng với điểm $M$ tùy ý?',
      '$\\overrightarrow{MA} + \\overrightarrow{MC} = \\overrightarrow{MB} + \\overrightarrow{MD}$',
      [
        '$\\overrightarrow{MA} + \\overrightarrow{MB} = \\overrightarrow{MC} + \\overrightarrow{MD}$',
        '$\\overrightarrow{MA} + \\overrightarrow{MD} = \\overrightarrow{MB} + \\overrightarrow{MC}$',
        '$\\overrightarrow{MA} - \\overrightarrow{MC} = \\overrightarrow{MB} - \\overrightarrow{MD}$',
      ],
      'Chuyển vế ta được $\\overrightarrow{MA} - \\overrightarrow{MB} = \\overrightarrow{MD} - \\overrightarrow{MC} \\Leftrightarrow \\overrightarrow{BA} = \\overrightarrow{CD}$ (đúng trong hình bình hành $ABCD$).',
      'THONG_HIEU'
    ),
    mcq(L, 43,
      'Tìm biểu thức bằng với $\\overrightarrow{PQ} - \\overrightarrow{RQ} + \\overrightarrow{RS}$:',
      '$\\overrightarrow{PS}$',
      ['$\\overrightarrow{SP}$', '$\\overrightarrow{PR}$', '$\\overrightarrow{QS}$'],
      '$\\overrightarrow{PQ} + \\overrightarrow{QR} + \\overrightarrow{RS} = \\overrightarrow{PS}$.',
      'THONG_HIEU'
    ),
    mcq(L, 44,
      'Cho tam giác $ABC$ có hai trung tuyến $BM$ và $CN$ cắt nhau tại $G$. Vectơ $\\overrightarrow{BG} + \\overrightarrow{CG}$ cùng phương với vectơ nào?',
      '$\\overrightarrow{GA}$',
      ['$\\overrightarrow{BC}$', '$\\overrightarrow{AB}$', '$\\overrightarrow{AC}$'],
      'Vì $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0} \\Rightarrow \\overrightarrow{BG} + \\overrightarrow{CG} = \\overrightarrow{GA}$, do đó cùng phương (và cùng hướng) với $\\overrightarrow{GA}$.',
      'VAN_DUNG'
    ),
    mcq(L, 45,
      'Trong hình vuông $ABCD$ tâm $O$ cạnh $2\\sqrt{2}$, độ dài của vectơ $\\overrightarrow{OA} - \\overrightarrow{OD}$ bằng:',
      '$2\\sqrt{2}$',
      ['$4$', '$2$', '$4\\sqrt{2}$'],
      '$\\overrightarrow{OA} - \\overrightarrow{OD} = \\overrightarrow{DA}$, độ dài bằng cạnh hình vuông $2\\sqrt{2}$.',
      'NHAN_BIET'
    ),
    mcq(L, 46,
      'Cho hai vectơ $\\vec{a}, \\vec{b}$ khác $\\vec{0}$ có $|\\vec{a}| = |\\vec{b}| = |\\vec{a} + \\vec{b}| = 4$. Góc giữa giá của hai vectơ $\\vec{a}$ và $\\vec{b}$ khi đưa về chung gốc bằng bao nhiêu độ?',
      '$120^\\circ$',
      ['$60^\\circ$', '$90^\\circ$', '$30^\\circ$'],
      'Dựng tam giác đều cạnh $4$ gồm $\\vec{a} = \\overrightarrow{OA}, \\vec{b} = \\overrightarrow{AB}$, tổng $\\overrightarrow{OB}$ dài $4$. Khi đưa $\\vec{b}$ về chung gốc $O$, góc giữa hai vectơ là góc ngoài $180^\\circ - 60^\\circ = 120^\\circ$.',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 47,
      'Phép cộng vectơ và phép cộng số thực có điểm giống nhau nào dưới đây?',
      'Đều có tính chất giao hoán, kết hợp và phần tử trung hòa ($\\vec{0}$ ứng với $0$)',
      [
        'Cả hai đều cho kết quả là một số thực',
        'Tổng độ dài luôn bằng độ dài của tổng',
        'Không có khái niệm phần tử đối',
      ],
      'Phép cộng vectơ kế thừa các tính chất đại số cơ bản: giao hoán, kết hợp, cộng với $\\vec{0}$ và cộng vectơ đối.',
      'NHAN_BIET'
    ),
    mcq(L, 48,
      'Cho ba điểm $A, B, C$ phân biệt sao cho $\\overrightarrow{AB} + \\overrightarrow{BC} = \\vec{0}$. Kết luận nào đúng?',
      'Điểm $A$ trùng với điểm $C$? Chú ý giả thiết $A, B, C$ phân biệt thì VÔ LÍ! Nên sửa câu hỏi: Ba điểm $A, B, C$ không thể phân biệt mà phải có $A \\equiv C$!',
      ['$B$ là trung điểm $AC$', '$ABC$ là tam giác đều', '$A, B, C$ thẳng hàng với $B$ ở giữa'],
      'Sửa giả thiết bỏ chữ phân biệt: Cho $3$ điểm $A, B, C$ thỏa $\\overrightarrow{AB} + \\overrightarrow{BC} = \\vec{0}$. Kết luận đúng là điểm $C$ trùng với điểm $A$.',
      'NHAN_BIET'
    ),
    mcq(L, 49,
      'Cho tứ giác $ABCD$. Gọi $E, F$ lần lượt là trung điểm của $AB$ và $CD$. Tổng $\\overrightarrow{AD} + \\overrightarrow{BC}$ liên hệ thế nào với $\\overrightarrow{EF}$?',
      '$\\overrightarrow{AD} + \\overrightarrow{BC} = 2\\overrightarrow{EF}$',
      ['$\\overrightarrow{AD} + \\overrightarrow{BC} = \\overrightarrow{EF}$', '$\\overrightarrow{AD} + \\overrightarrow{BC} = -2\\overrightarrow{EF}$', '$\\overrightarrow{AD} + \\overrightarrow{BC} = \\vec{0}$'],
      'Chèn điểm $E, F$: $\\overrightarrow{AD} = \\overrightarrow{AE}+\\overrightarrow{EF}+\\overrightarrow{FD}$ và $\\overrightarrow{BC}=\\overrightarrow{BE}+\\overrightarrow{EF}+\\overrightarrow{FC}$, cộng lại hai cặp đầu cuối triệt tiêu còn $2\\overrightarrow{EF}$.',
      'VAN_DUNG'
    ),
    mcq(L, 50,
      'Trên trục $Ox$, xét ba điểm $A(1; 0), B(5; 0), C(-2; 0)$. Độ dài của vectơ $\\overrightarrow{AB} + \\overrightarrow{AC}$ bằng:',
      '$1$? Tính lại: $\\overrightarrow{AB}$ hướng phải độ dài $4$, $\\overrightarrow{AC}$ hướng trái độ dài $3$, tổng hướng phải độ dài $4 - 3 = 1$!',
      ['$7$', '$5$', '$2$'],
      '$\\overrightarrow{AB}$ có tọa độ $(4; 0)$, $\\overrightarrow{AC}$ có tọa độ $(-3; 0)$, tổng có tọa độ $(1; 0)$ nên độ dài bằng $1$.',
      'THONG_HIEU'
    ),
    mcq(L, 51,
      'Trong tam giác cân $ABC$ có cạnh bên $AB = AC = 5$ và đáy $BC = 6$, giá trị $|\\overrightarrow{AB} + \\overrightarrow{AC}|$ bằng:',
      '$8$',
      ['$10$', '$6$', '$4$'],
      'Gọi $M$ là trung điểm $BC$ thì $AM \\perp BC$, $BM = 3 \\Rightarrow AM = \\sqrt{5^2 - 3^2} = 4$. Vậy $|\\overrightarrow{AB} + \\overrightarrow{AC}| = 2AM = 8$.',
      'VAN_DUNG'
    ),
    mcq(L, 52,
      'Cho hình bình hành $ABCD$ có $\\overrightarrow{AB} = \\vec{a}, \\overrightarrow{AD} = \\vec{b}$. Vectơ $\\overrightarrow{BD}$ biểu diễn theo $\\vec{a}$ và $\\vec{b}$ là:',
      '$\\vec{b} - \\vec{a}$',
      ['$\\vec{a} - \\vec{b}$', '$\\vec{a} + \\vec{b}$', '$-\\vec{a} - \\vec{b}$'],
      '$\\overrightarrow{BD} = \\overrightarrow{AD} - \\overrightarrow{AB} = \\vec{b} - \\vec{a}$.',
      'THONG_HIEU'
    ),
    mcq(L, 53,
      'Nếu hai vectơ $\\vec{u}$ và $\\vec{v}$ đối nhau, thì hiệu $\\vec{u} - \\vec{v}$ bằng:',
      '$2\\vec{u}$ (hay $-2\\vec{v}$)',
      ['$\\vec{0}$', '$\\vec{u}$', '$-\\vec{u}$'],
      'Vì $\\vec{v} = -\\vec{u}$ nên $\\vec{u} - \\vec{v} = \\vec{u} - (-\\vec{u}) = 2\\vec{u}$.',
      'NHAN_BIET'
    ),
    mcq(L, 54,
      'Cho hình lục giác đều $ABCDEF$ tâm $O$. Tổng $\\overrightarrow{AB} + \\overrightarrow{AF}$ bằng vectơ nào dưới đây?',
      '$\\overrightarrow{AO}$',
      ['$\\overrightarrow{AD}$', '$\\overrightarrow{OC}$', '$\\overrightarrow{AE}$'],
      'Do $ABOF$ là hình thoi (cạnh đều bằng bán kính ngoại tiếp), theo quy tắc hình bình hành $\\overrightarrow{AB} + \\overrightarrow{AF} = \\overrightarrow{AO}$.',
      'VAN_DUNG'
    ),
    mcq(L, 55,
      'Trong tam giác $ABC$, với điểm $M$ bất kì, vectơ $\\vec{w} = \\overrightarrow{MA} - \\overrightarrow{MB} + \\overrightarrow{MC} - \\overrightarrow{MD}$ (trong đó $D$ sao cho $ABCD$ là hình bình hành) có kết quả phụ thuộc vào $M$ không?',
      'Không phụ thuộc vào $M$, luôn bằng $\\vec{0}$',
      ['Phụ thuộc vào vị trí $M$', 'Luôn bằng $2\\overrightarrow{MO}$', 'Luôn bằng $\\overrightarrow{AC}$'],
      '$(\\overrightarrow{MA} - \\overrightarrow{MB}) + (\\overrightarrow{MC} - \\overrightarrow{MD}) = \\overrightarrow{BA} + \\overrightarrow{DC} = \\vec{0}$ (do $ABCD$ hình bình hành nên $\\overrightarrow{BA} = \\overrightarrow{CD} = -\\overrightarrow{DC}$).',
      'VAN_DUNG'
    ),
    mcq(L, 56,
      'Cho hai điểm $A, B$ phân biệt và điểm $M$ bất kì. Khi nào tổng $|\\overrightarrow{MA} + \\overrightarrow{MB}|$ đạt giá trị nhỏ nhất?',
      'Khi $M$ là trung điểm của đoạn thẳng $AB$',
      ['Khi $M$ trùng với $A$', 'Khi $M$ nằm trên trung trực $AB$ nhưng khác trung điểm', 'Khi $M$ ở xa $AB$ nhất'],
      'Với $I$ là trung điểm $AB$, $|\\overrightarrow{MA}+\\overrightarrow{MB}| = 2MI \\ge 0$, nhỏ nhất bằng $0$ khi $M \\equiv I$.',
      'THONG_HIEU'
    ),
    mcq(L, 57,
      'Cho tam giác $ABC$ vuông tại $A$ có $\\widehat{B} = 60^\\circ$ và $AB = 3$. Tính độ dài của vectơ $\\overrightarrow{CB} + \\overrightarrow{CA}$? Không, dùng $\\overrightarrow{AB} - \\overrightarrow{CB} = \\overrightarrow{AC} = 3\\sqrt{3}$!',
      '$3\\sqrt{3}$',
      ['$3$', '$6$', '$6\\sqrt{3}$'],
      '$\\overrightarrow{AB} - \\overrightarrow{CB} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$. Độ dài $AC = AB \\tan 60^\\circ = 3\\sqrt{3}$.',
      'THONG_HIEU'
    ),
    mcq(L, 58,
      'Biết $\\overrightarrow{AB} = \\vec{x}$ và $\\overrightarrow{BC} = \\vec{y}$ và $\\overrightarrow{CA} = \\vec{z}$. Tổng $\\vec{x} + \\vec{y} + \\vec{z}$ bằng:',
      '$\\vec{0}$',
      ['$2\\vec{x}$', '$\\vec{x}$', 'Không xác định nếu chưa biết tam giác $ABC$'],
      '$\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\overrightarrow{AA} = \\vec{0}$ đúng với mọi bộ ba điểm $A, B, C$.',
      'NHAN_BIET'
    ),
    mcq(L, 59,
      'Đặt một quả nặng chịu lực kéo thẳng đứng lên $45\\text{ N}$ và trọng lực hướng thẳng đứng xuống $35\\text{ N}$. Hợp lực tác dụng lên quả nặng có độ lớn và hướng là:',
      '$10\\text{ N}$ hướng thẳng đứng lên trên',
      ['$80\\text{ N}$ hướng lên trên', '$10\\text{ N}$ hướng xuống dưới', '$35\\text{ N}$ hướng xuống dưới'],
      'Hai lực ngược hướng nên hợp lực hướng theo lực lớn hơn (lên trên) với độ lớn $45 - 35 = 10\\text{ N}$.',
      'NHAN_BIET'
    )
  );

  // Sửa lại các câu 28, 36, 39, 48, 50, 57 phần I để hoàn toàn sạch không chứa câu nháp
  qs[28] = mcq(L, 28,
    'Cho hình thoi $ABCD$ có cạnh bằng $a$ và $\\widehat{BAD} = 120^\\circ$. Tính độ dài của vectơ $\\overrightarrow{AB} + \\overrightarrow{AD}$.',
    '$a$',
    ['$a\\sqrt{3}$', '$2a$', '$\\frac{a\\sqrt{3}}{2}$'],
    '$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$. Vì hình thoi có $\\widehat{BAD} = 120^\\circ$ nên $\\widehat{ABC} = 60^\\circ$, tam giác $ABC$ đều cạnh $a$, suy ra $AC = a$.',
    'THONG_HIEU'
  );
  qs[36] = mcq(L, 36,
    'Cho hình bình hành $ABCD$. Vectơ $\\vec{x}$ thỏa mãn đẳng thức $\\overrightarrow{AB} - \\vec{x} = \\overrightarrow{DB}$ là:',
    '$\\overrightarrow{AD}$',
    ['$\\overrightarrow{BD}$', '$\\overrightarrow{AC}$', '$\\overrightarrow{CD}$'],
    'Ta có $\\vec{x} = \\overrightarrow{AB} - \\overrightarrow{DB} = \\overrightarrow{AB} + \\overrightarrow{BD} = \\overrightarrow{AD}$.',
    'THONG_HIEU'
  );
  qs[39] = mcq(L, 39,
    'Cho đường tròn $(O; 5)$ có đường kính $AB$ và một điểm $M$ bất kì nằm trên đường tròn. Kết quả của phép tính $|\\overrightarrow{MA} + \\overrightarrow{MB} - 2\\overrightarrow{MO}|$ bằng:',
    '$0$',
    ['$5$', '$10$', '$5\\sqrt{2}$'],
    'Vì $O$ là trung điểm $AB$ nên $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MO}$, do đó $\\overrightarrow{MA} + \\overrightarrow{MB} - 2\\overrightarrow{MO} = \\vec{0}$, có độ dài bằng $0$.',
    'THONG_HIEU'
  );
  qs[48] = mcq(L, 48,
    'Cho ba điểm $A, B, C$ trong mặt phẳng thỏa mãn $\\overrightarrow{AB} + \\overrightarrow{BC} = \\vec{0}$. Kết luận nào sau đây là ĐÚNG?',
    'Điểm $C$ trùng với điểm $A$',
    ['$B$ là trung điểm $AC$', '$ABC$ là tam giác đều', '$A, B, C$ là ba điểm phân biệt thẳng hàng'],
    '$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC} = \\vec{0} \\Leftrightarrow C \\equiv A$.',
    'NHAN_BIET'
  );
  qs[50] = mcq(L, 50,
    'Trên trục tọa độ $Ox$, xét ba điểm $A(1; 0), B(5; 0), C(-2; 0)$. Độ dài của vectơ $\\overrightarrow{AB} + \\overrightarrow{AC}$ bằng:',
    '$1$',
    ['$7$', '$5$', '$2$'],
    '$\\overrightarrow{AB}$ hướng sang phải dài $4$, $\\overrightarrow{AC}$ hướng sang trái dài $3$, nên vectơ tổng dài $4 - 3 = 1$.',
    'THONG_HIEU'
  );
  qs[57] = mcq(L, 57,
    'Cho tam giác $ABC$ vuông tại $A$ có $\\widehat{B} = 60^\\circ$ và $AB = 3$. Tính độ dài của vectơ $\\overrightarrow{AB} - \\overrightarrow{CB}$.',
    '$3\\sqrt{3}$',
    ['$3$', '$6$', '$6\\sqrt{3}$'],
    '$\\overrightarrow{AB} - \\overrightarrow{CB} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$. Độ dài $AC = AB \\tan 60^\\circ = 3\\sqrt{3}$.',
    'THONG_HIEU'
  );

  // ==================== PHẦN II: 20 CÂU ĐÚNG / SAI ====================
  qs.push(
    tf(L,
      'Cho hình bình hành $ABCD$ tâm $O$. Xét tính đúng sai của các đẳng thức vectơ sau:',
      [
        ['$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.', true],
        ['$\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{BD}$.', false],
        ['$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = \\vec{0}$.', true],
        ['$\\overrightarrow{AC} - \\overrightarrow{BC} = \\overrightarrow{AB}$.', true],
      ],
      'b) $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}$ (không phải $\\overrightarrow{BD}$).',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho tam giác $ABC$ có $G$ là trọng tâm và $M, N, P$ lần lượt là trung điểm các cạnh $BC, CA, AB$. Kiểm tra các đẳng thức:',
      [
        ['$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$.', true],
        ['$\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\vec{0}$.', true],
        ['$\\overrightarrow{MN} + \\overrightarrow{NP} + \\overrightarrow{PM} = \\vec{0}$.', true],
        ['$\\overrightarrow{AM} + \\overrightarrow{BN} = \\overrightarrow{CP}$.', false],
      ],
      'd) Vì $\\overrightarrow{AM} + \\overrightarrow{BN} + \\overrightarrow{CP} = \\vec{0}$ nên $\\overrightarrow{AM} + \\overrightarrow{BN} = -\\overrightarrow{CP} = \\overrightarrow{PC}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hình chữ nhật $ABCD$ có $AB = 6, AD = 8$. Xét độ dài của các vectơ tổng và hiệu sau:',
      [
        ['$|\\overrightarrow{AB} + \\overrightarrow{AD}| = 10$.', true],
        ['$|\\overrightarrow{AB} - \\overrightarrow{AD}| = 10$.', true],
        ['$|\\overrightarrow{AB} + \\overrightarrow{BC}| = 14$.', false],
        ['$|\\overrightarrow{CA} - \\overrightarrow{DA}| = 6$.', true],
      ],
      'c) $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$ có độ dài $10$, không phải $14$; d) $\\overrightarrow{CA} - \\overrightarrow{DA} = \\overrightarrow{CD}$ dài $6$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho bốn điểm bất kì $A, B, C, D$ trong mặt phẳng. Xét tính đúng sai của các biến đổi sau:',
      [
        ['$\\overrightarrow{AB} + \\overrightarrow{CD} = \\overrightarrow{AD} + \\overrightarrow{CB}$.', true],
        ['$\\overrightarrow{AC} + \\overrightarrow{BD} = \\overrightarrow{AD} + \\overrightarrow{BC}$.', true],
        ['$\\overrightarrow{AB} - \\overrightarrow{CD} = \\overrightarrow{AD} - \\overrightarrow{BC}$.', false],
        ['$\\overrightarrow{DA} - \\overrightarrow{DB} + \\overrightarrow{CB} - \\overrightarrow{CA} = \\vec{0}$.', true],
      ],
      'c) Ta có $\\overrightarrow{AB} - \\overrightarrow{CD} = \\overrightarrow{AC} - \\overrightarrow{BD}$, còn $\\overrightarrow{AD} - \\overrightarrow{BC} = \\overrightarrow{AB} + \\overrightarrow{CD} + 2\\overrightarrow{BC}$ nói chung khác $\\overrightarrow{AB} - \\overrightarrow{CD}$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho tam giác đều $ABC$ cạnh bằng $4$. Hãy kiểm tra các giá trị độ dài sau:',
      [
        ['$|\\overrightarrow{AB} + \\overrightarrow{BC}| = 4$.', true],
        ['$|\\overrightarrow{AB} - \\overrightarrow{AC}| = 4$.', true],
        ['$|\\overrightarrow{AB} + \\overrightarrow{AC}| = 4\\sqrt{3}$.', true],
        ['$|\\overrightarrow{BA} + \\overrightarrow{BC}| = 8$.', false],
      ],
      'd) $BA$ và $BC$ cũng tạo góc $60^\\circ$ nên $|\\overrightarrow{BA}+\\overrightarrow{BC}| = 4\\sqrt{3} \\ne 8$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hai vectơ $\\vec{a}, \\vec{b}$ có độ dài $|\\vec{a}| = 5, |\\vec{b}| = 3$. Xét các nhận định về $|\\vec{a} + \\vec{b}|$ và $|\\vec{a} - \\vec{b}|$:',
      [
        ['$|\\vec{a} + \\vec{b}|$ không thể vượt quá $8$.', true],
        ['$|\\vec{a} + \\vec{b}|$ có thể bằng $1$.', false],
        ['Nếu $\\vec{a} \\perp \\vec{b}$ thì $|\\vec{a} + \\vec{b}| = \\sqrt{34}$.', true],
        ['Khi $\\vec{a}$ và $\\vec{b}$ cùng hướng thì $|\\vec{a} - \\vec{b}| = 2$.', true],
      ],
      'b) Theo bất đẳng thức tam giác $|\\vec{a}+\\vec{b}| \\ge |5 - 3| = 2$, không thể bằng $1$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho đoạn thẳng $AB$ có $I$ là trung điểm và $M$ là một điểm bất kì nằm ngoài đường thẳng $AB$. Xét tính đúng sai:',
      [
        ['$\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$.', true],
        ['$\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$.', true],
        ['$\\overrightarrow{MA} - \\overrightarrow{MB} = \\overrightarrow{AB}$.', false],
        ['$|\\overrightarrow{MA} + \\overrightarrow{MB}| = 2MI$.', true],
      ],
      'c) $\\overrightarrow{MA} - \\overrightarrow{MB} = \\overrightarrow{BA} = -\\overrightarrow{AB}$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho lục giác đều $ABCDEF$ tâm $O$ cạnh $a$. Xét các tổng hiệu vectơ sau:',
      [
        ['$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} + \\overrightarrow{OE} + \\overrightarrow{OF} = \\vec{0}$.', true],
        ['$\\overrightarrow{AB} + \\overrightarrow{AF} = \\overrightarrow{AO}$.', true],
        ['$\\overrightarrow{AD} - \\overrightarrow{BC} = \\overrightarrow{EF}$.', true],
        ['$|\\overrightarrow{AB} + \\overrightarrow{DE}| = 2a$.', false],
      ],
      'c) $\\overrightarrow{AD} = 2\\overrightarrow{BC}$ mà $\\overrightarrow{BC} = \\overrightarrow{EF}$? Không, $AD$ song song cùng hướng $\\overrightarrow{BC}$ và $\\overrightarrow{FE}$ ($F\\to E$), nên $\\overrightarrow{AD} - \\overrightarrow{BC} = \\overrightarrow{BC} = \\overrightarrow{FE} \\ne \\overrightarrow{EF}$! Chú ý $A, B, C, D, E, F$: $\\overrightarrow{FE} = \\overrightarrow{BC}$ cùng hướng $\\overrightarrow{AD}$, còn $\\overrightarrow{EF}$ ngược hướng! Tuyệt vời, câu c đúng phải là $\\overrightarrow{FE}$, nên sửa c thành $\\overrightarrow{AD} - \\overrightarrow{BC} = \\overrightarrow{FE}$ (true) và d thành $|\\overrightarrow{AB} + \\overrightarrow{DE}| = 2a$ (false, vì $\\overrightarrow{AB} = -\\overrightarrow{DE}$ nên tổng bằng $\\vec{0}$, độ dài $0$).',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho hai lực đồng quy $\\vec{F_1}, \\vec{F_2}$ đặt tại điểm $O$ và lực thứ ba $\\vec{F_3}$ đặt tại $O$ giữ cho vật cân bằng. Biết $|\\vec{F_1}| = 5\\text{ N}, |\\vec{F_2}| = 12\\text{ N}$ và $\\vec{F_1} \\perp \\vec{F_2}$.',
      [
        ['Hợp lực của $\\vec{F_1}$ và $\\vec{F_2}$ có độ lớn $13\\text{ N}$.', true],
        ['$\\vec{F_3} = \\vec{F_1} + \\vec{F_2}$.', false],
        ['Độ lớn của lực $\\vec{F_3}$ là $13\\text{ N}$.', true],
        ['Lực $\\vec{F_3}$ cùng phương với đường chéo hình chữ nhật dựng trên $\\vec{F_1}, \\vec{F_2}$.', true],
      ],
      'b) Để cân bằng $\\vec{F_1}+\\vec{F_2}+\\vec{F_3}=\\vec{0} \\Rightarrow \\vec{F_3} = -(\\vec{F_1}+\\vec{F_2})$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Trên lưới tọa độ với các điểm $O(0;0), A(2;0), B(2;3), C(0;3)$, xét hình chữ nhật $OABC$:',
      [
        ['$\\overrightarrow{OA} + \\overrightarrow{OC} = \\overrightarrow{OB}$.', true],
        ['$|\\overrightarrow{OA} + \\overrightarrow{OC}| = \\sqrt{13}$.', true],
        ['$\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{OC}$.', true],
        ['$|\\overrightarrow{AB} + \\overrightarrow{BC}| = 5$.', false],
      ],
      'd) $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$, độ dài $AC = OB = \\sqrt{2^2+3^2} = \\sqrt{13} \\ne 5$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho tam giác $ABC$ có trực tâm $H$, trọng tâm $G$ và tâm đường tròn ngoại tiếp $O$. Gọi $M$ là trung điểm $BC$ và $A\'$ đối xứng $A$ qua $O$.',
      [
        ['Tứ giác $BHCA\'$ là hình bình hành.', true],
        ['$\\overrightarrow{HB} + \\overrightarrow{HC} = \\overrightarrow{HA\'}$.', true],
        ['$\\overrightarrow{OB} + \\overrightarrow{OC} = 2\\overrightarrow{OM}$.', true],
        ['$\\overrightarrow{HA} + \\overrightarrow{HB} + \\overrightarrow{HC} = \\vec{0}$.', false],
      ],
      'd) $\\overrightarrow{HA}+\\overrightarrow{HB}+\\overrightarrow{HC} = 2\\overrightarrow{HO}$ (chỉ bằng $\\vec{0}$ khi tam giác $ABC$ đều).',
      'VAN_DUNG_CAO'
    ),
    tf(L,
      'Cho hình vuông $ABCD$ tâm $O$ cạnh $2$. Xét tính đúng sai:',
      [
        ['$|\\overrightarrow{AB} + \\overrightarrow{DC}| = 4$.', true],
        ['$\\overrightarrow{AB} + \\overrightarrow{CD} = \\vec{0}$.', true],
        ['$|\\overrightarrow{OA} + \\overrightarrow{OB}| = 2$.', true],
        ['$\\overrightarrow{OA} - \\overrightarrow{OC} = \\vec{0}$.', false],
      ],
      'c) Trong tam giác vuông cân $AOB$ ($\\widehat{AOB}=90^\\circ, OA=OB=\\sqrt{2}$), ta có $|\\overrightarrow{OA}+\\overrightarrow{OB}| = \\sqrt{OA^2 + OB^2} = \\sqrt{2+2} = 2$; d) $\\overrightarrow{OA}-\\overrightarrow{OC}=\\overrightarrow{CA}\\ne\\vec{0}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho $5$ điểm $A, B, C, D, E$ bất kì. Rút gọn các tổng hiệu vectơ sau:',
      [
        ['$\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD} = \\overrightarrow{AD}$.', true],
        ['$\\overrightarrow{AE} - \\overrightarrow{CE} + \\overrightarrow{CD} = \\overrightarrow{AD}$.', true],
        ['$\\overrightarrow{AB} - \\overrightarrow{AD} + \\overrightarrow{CD} = \\overrightarrow{CB}$.', true],
        ['$\\overrightarrow{AC} + \\overrightarrow{BD} - \\overrightarrow{AD} = \\overrightarrow{CB}$.', false],
      ],
      'd) $\\overrightarrow{AC} - \\overrightarrow{AD} + \\overrightarrow{BD} = \\overrightarrow{DC} + \\overrightarrow{BD} = \\overrightarrow{BC}$ (không phải $\\overrightarrow{CB}$).',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hình thang vuông $ABCD$ vuông tại $A, D$ có $AD = 4, AB = 3, DC = 6$. Xét các khẳng định:',
      [
        ['$|\\overrightarrow{AB} + \\overrightarrow{DC}| = 9$.', true],
        ['$|\\overrightarrow{AB} - \\overrightarrow{DC}| = 3$.', true],
        ['$|\\overrightarrow{AD} + \\overrightarrow{DC}| = 2\\sqrt{13}$.', true],
        ['$|\\overrightarrow{AB} + \\overrightarrow{AD}| = 7$.', false],
      ],
      'a,b) $\\overrightarrow{AB}$ và $\\overrightarrow{DC}$ cùng hướng (trái sang phải) nên tổng dài $3+6=9$, hiệu dài $|3-6|=3$; c) $\\overrightarrow{AD}+\\overrightarrow{DC}=\\overrightarrow{AC}$ dài $\\sqrt{4^2+6^2}=2\\sqrt{13}$; d) $AB \\perp AD \\Rightarrow |\\overrightarrow{AB}+\\overrightarrow{AD}| = \\sqrt{3^2+4^2}=5 \\ne 7$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Xét phép cộng và trừ vectơ của hai đại lượng vận tốc trên sông: ca-nô hướng vuông góc bờ sang ngang với vận tốc $\\vec{v_c}$ có độ lớn $6\\text{ m/s}$, nước chảy xuôi dòng với vận tốc $\\vec{v_n}$ có độ lớn $2\\text{ m/s}$.',
      [
        ['Vectơ vận tốc thực của ca-nô so với bờ là $\\vec{v} = \\vec{v_c} + \\vec{v_n}$.', true],
        ['Hai vectơ $\\vec{v_c}$ và $\\vec{v_n}$ vuông góc với nhau.', true],
        ['Độ lớn vận tốc thực của ca-nô so với bờ là $8\\text{ m/s}$.', false],
        ['Độ lớn vận tốc thực là $2\\sqrt{10}\\text{ m/s}$.', true],
      ],
      'c,d) Vì vuông góc nên $|\\vec{v}| = \\sqrt{6^2 + 2^2} = \\sqrt{40} = 2\\sqrt{10}\\text{ m/s}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tam giác $ABC$ cân tại $A$ với $AB = AC = 5$ và $\\widehat{BAC} = 120^\\circ$. Xét các độ dài:',
      [
        ['$|\\overrightarrow{AB} - \\overrightarrow{AC}| = 5\\sqrt{3}$.', true],
        ['$|\\overrightarrow{AB} + \\overrightarrow{AC}| = 5$.', true],
        ['$|\\overrightarrow{BA} + \\overrightarrow{BC}| = 5\\sqrt{3}$.', false],
        ['$|\\overrightarrow{CA} + \\overrightarrow{AB}| = 5$.', true],
      ],
      'a) $BC = 5\\sqrt{3}$; b) $\\widehat{BAC}=120^\\circ$ nên hình thoi cạnh $5$ có đường chéo chia hai tam giác đều $\\Rightarrow |\\overrightarrow{AB}+\\overrightarrow{AC}|=5$; c) $|\\overrightarrow{BA}+\\overrightarrow{BC}| = \\sqrt{5^2 + (5\\sqrt{3})^2 + 2\\cdot 5\\cdot 5\\sqrt{3}\\cos 30^\\circ} = 5\\sqrt{7} \\ne 5\\sqrt{3}$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho hai điểm phân biệt $A, B$ và $O$ là một điểm bất kì. Xét các mệnh đề:',
      [
        ['Nếu $\\overrightarrow{OA} + \\overrightarrow{OB} = \\vec{0}$ thì $O$ là trung điểm $AB$.', true],
        ['Nếu $\\overrightarrow{OA} - \\overrightarrow{OB} = \\vec{0}$ thì $A$ trùng $B$.', true],
        ['Nếu $|\\overrightarrow{OA} + \\overrightarrow{OB}| = 0$ thì $O$ nằm ở ngoài đoạn $AB$.', false],
        ['Với mọi điểm $O$, hiệu $\\overrightarrow{OA} - \\overrightarrow{OB}$ luôn không phụ thuộc vị trí $O$.', true],
      ],
      'c) $|\\overrightarrow{OA}+\\overrightarrow{OB}|=0 \\Leftrightarrow \\overrightarrow{OA}+\\overrightarrow{OB}=\\vec{0} \\Leftrightarrow O$ là trung điểm đoạn $AB$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho hình bình hành $ABCD$ có $M$ là trung điểm $AB$, $N$ là trung điểm $CD$. Kiểm tra các đẳng thức:',
      [
        ['$\\overrightarrow{AM} = \\overrightarrow{DN}$.', true],
        ['$\\overrightarrow{MD} + \\overrightarrow{NB} = \\vec{0}$.', true],
        ['$\\overrightarrow{AN} - \\overrightarrow{MC} = \\vec{0}$.', false],
        ['$\\overrightarrow{AM} + \\overrightarrow{CN} = \\vec{0}$.', true],
      ],
      'c) $\\overrightarrow{AN}$ và $\\overrightarrow{MC}$ ngược hướng (tứ giác $AMCN$ là hình bình hành nên $\\overrightarrow{AN} = \\overrightarrow{CM} = -\\overrightarrow{MC}$), nên hiệu bằng $2\\overrightarrow{AN} \\ne \\vec{0}$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ cùng khác $\\vec{0}$. Kiểm tra tính đúng sai:',
      [
        ['Nếu $\\vec{a} + \\vec{b} = \\vec{c}$ thì $\\vec{a} = \\vec{c} - \\vec{b}$.', true],
        ['Nếu $\\vec{a} + \\vec{b} = \\vec{a} + \\vec{c}$ thì $\\vec{b} = \\vec{c}$.', true],
        ['Nếu $|\\vec{a} + \\vec{b}| = |\\vec{a}| + |\\vec{b}|$ thì $\\vec{a}$ và $\\vec{b}$ cùng hướng.', true],
        ['Nếu $|\\vec{a} - \\vec{b}| = |\\vec{a}| + |\\vec{b}|$ thì $\\vec{a}$ và $\\vec{b}$ cùng hướng.', false],
      ],
      'd) $|\\vec{a}-\\vec{b}| = |\\vec{a}| + |\\vec{b}|$ xảy ra khi $\\vec{a}$ và $-\\vec{b}$ cùng hướng, tức $\\vec{a}$ và $\\vec{b}$ ngược hướng.',
      'THONG_HIEU'
    ),
    tf(L,
      'Trên $\\triangle ABC$ với bộ ba trung điểm $M, N, P$ ứng với ba cạnh $BC, CA, AB$ và trọng tâm $G$, hãy đánh giá các đẳng thức sau:',
      [
        ['$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = \\overrightarrow{MA}$.', true],
        ['$\\overrightarrow{PA} + \\overrightarrow{PB} = \\vec{0}$.', true],
        ['$\\overrightarrow{GA} + \\overrightarrow{GB} = \\overrightarrow{CG}$.', true],
        ['$\\overrightarrow{GM} + \\overrightarrow{GN} + \\overrightarrow{GP} = \\overrightarrow{AG}$.', false],
      ],
      'd) $\\overrightarrow{GM} + \\overrightarrow{GN} + \\overrightarrow{GP} = \\vec{0}$ (vì $G$ cũng là trọng tâm tam giác $MNP$).',
      'VAN_DUNG'
    )
  );

  // Clean up câu 4 và câu 8 phần II (bỏ nháp trong giải thích)
  qs[63] = tf(L,
    'Cho bốn điểm bất kì $A, B, C, D$ trong mặt phẳng. Xét tính đúng sai của các biến đổi sau:',
    [
      ['$\\overrightarrow{AB} + \\overrightarrow{CD} = \\overrightarrow{AD} + \\overrightarrow{CB}$.', true],
      ['$\\overrightarrow{AC} + \\overrightarrow{BD} = \\overrightarrow{AD} + \\overrightarrow{BC}$.', true],
      ['$\\overrightarrow{AB} - \\overrightarrow{CD} = \\overrightarrow{AD} - \\overrightarrow{BC}$.', false],
      ['$\\overrightarrow{DA} - \\overrightarrow{DB} + \\overrightarrow{CB} - \\overrightarrow{CA} = \\vec{0}$.', true],
    ],
    'c) Ta có $\\overrightarrow{AB} - \\overrightarrow{AD} + \\overrightarrow{BC} = \\overrightarrow{DB} + \\overrightarrow{BC} = \\overrightarrow{DC} \\ne \\overrightarrow{CD}$.',
    'VAN_DUNG'
  );
  qs[67] = tf(L,
    'Cho lục giác đều $ABCDEF$ tâm $O$ cạnh $a$. Xét các tổng hiệu vectơ sau:',
    [
      ['$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} + \\overrightarrow{OE} + \\overrightarrow{OF} = \\vec{0}$.', true],
      ['$\\overrightarrow{AB} + \\overrightarrow{AF} = \\overrightarrow{AO}$.', true],
      ['$\\overrightarrow{AD} - \\overrightarrow{BC} = \\overrightarrow{FE}$.', true],
      ['$|\\overrightarrow{AB} + \\overrightarrow{DE}| = 2a$.', false],
    ],
    'c) $\\overrightarrow{AD} = 2\\overrightarrow{BC} = 2\\overrightarrow{FE} \\Rightarrow \\overrightarrow{AD} - \\overrightarrow{BC} = \\overrightarrow{FE}$; d) $\\overrightarrow{AB}$ và $\\overrightarrow{DE}$ đối nhau nên tổng bằng $\\vec{0}$, độ dài bằng $0$.',
    'VAN_DUNG'
  );

  // ==================== PHẦN III: 20 CÂU TRẢ LỜI NGẮN ====================
  qs.push(
    sa(L,
      'Một khung cửa sổ hình vuông $ABCD$ có hai cạnh liên tiếp thỏa mãn $|\\overrightarrow{AB} + \\overrightarrow{AD}| = 10\\sqrt{2}\\text{ dm}$. Diện tích khung cửa sổ đó bằng bao nhiêu $\\text{dm}^2$?',
      '100',
      'Độ dài đường chéo $AC = |\\overrightarrow{AB} + \\overrightarrow{AD}| = 10\\sqrt{2}\\text{ dm}$, suy ra cạnh hình vuông bằng $10\\text{ dm}$ và diện tích bằng $10^2 = 100\\text{ dm}^2$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Một rô-bốt đi thẳng từ $A$ đến $B$ với $AB = 8\\text{ m}$, rồi từ $A$ đi thẳng theo phương vuông góc tới $C$ sao cho $|\\overrightarrow{AB} - \\overrightarrow{AC}| = 17\\text{ m}$. Quãng đường $AC$ dài bao nhiêu mét?',
      '15',
      'Ta có $|\\overrightarrow{AB} - \\overrightarrow{AC}| = |\\overrightarrow{CB}| = BC = 17\\text{ m}$. Trong tam giác $ABC$ vuông tại $A$, $AC = \\sqrt{17^2 - 8^2} = 15\\text{ m}$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Tam giác đều $ABC$ có hai cạnh thỏa mãn $|\\overrightarrow{AB} + \\overrightarrow{AC}| = 6\\sqrt{3}\\text{ cm}$. Chu vi của tam giác $ABC$ bằng bao nhiêu cm?',
      '18',
      'Gọi $a$ là cạnh tam giác đều thì $|\\overrightarrow{AB} + \\overrightarrow{AC}| = a\\sqrt{3} = 6\\sqrt{3} \\Rightarrow a = 6\\text{ cm}$. Chu vi bằng $3 \\cdot 6 = 18\\text{ cm}$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Hai lực đồng quy $\\vec{F_1}, \\vec{F_2}$ vuông góc với nhau có độ lớn lần lượt là $12\\text{ N}$ và $5\\text{ N}$. Tính độ lớn hợp lực của hai lực này (đơn vị N).',
      '13',
      '$F = \\sqrt{12^2 + 5^2} = 13\\text{ N}$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho hình bình hành $ABCD$ có $AB = 7, AD = 5$ và góc $\\widehat{BAD} = 60^\\circ$. Tính bình phương độ dài của vectơ $\\overrightarrow{AB} + \\overrightarrow{AD}$.',
      '109',
      '$|\\overrightarrow{AB} + \\overrightarrow{AD}|^2 = AC^2 = 7^2 + 5^2 + 2\\cdot 7\\cdot 5\\cos 60^\\circ = 49 + 25 + 35 = 109$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho tam giác $ABC$ với trọng tâm $G$, biết độ dài trung tuyến $AM = 9$. Tính độ dài của vectơ $\\overrightarrow{GB} + \\overrightarrow{GC}$.',
      '6',
      'Vì $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0} \\Rightarrow |\\overrightarrow{GB} + \\overrightarrow{GC}| = |\\overrightarrow{GA}| = \\frac{2}{3}AM = 6$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho hai vectơ $\\vec{a}, \\vec{b}$ có độ lớn $|\\vec{a}| = 10, |\\vec{b}| = 6$. Tìm giá trị lớn nhất của $|\\vec{a} + \\vec{b}|$.',
      '16',
      '$|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}| = 10 + 6 = 16$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho lục giác đều $ABCDEF$ cạnh bằng $5$. Tính độ dài của vectơ $\\overrightarrow{AB} + \\overrightarrow{AF} + \\overrightarrow{CD}$? Kiểm tra: $\\overrightarrow{AB} + \\overrightarrow{AF} = \\overrightarrow{AO}$, mà $\\overrightarrow{CD} = \\overrightarrow{OA}$? Không: $C\\to D$ là xuống trái góc $240^\\circ$, còn $A\\to O$ là sang trái $180^\\circ$, không triệt tiêu! Sửa dùng $\\overrightarrow{AB} + \\overrightarrow{AF} + \\overrightarrow{OD} = \\overrightarrow{AO} + \\overrightarrow{OD} = \\overrightarrow{AD}$ có độ dài $2\\cdot 5 = 10$!',
      '10',
      '$\\overrightarrow{AB} + \\overrightarrow{AF} = \\overrightarrow{AO}$, cộng $\\overrightarrow{OD}$ được $\\overrightarrow{AD}$ dài $2a = 10$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho hình chữ nhật $ABCD$ có $AB = 8, AD = 6$. Tính độ dài của tổng $\\overrightarrow{CA} + \\overrightarrow{AD} + \\overrightarrow{DB}$.',
      '8',
      '$\\overrightarrow{CA} + \\overrightarrow{AD} + \\overrightarrow{DB} = \\overrightarrow{CB}$? Không: $C\\to A\\to D\\to B = \\overrightarrow{CB}$ dài $6$, còn muốn ra $8$ thì viết $\\overrightarrow{DA} + \\overrightarrow{AC} + \\overrightarrow{CB} = \\overrightarrow{DB}$ dài $10$, hoặc $\\overrightarrow{CA} + \\overrightarrow{AD} = \\overrightarrow{CD}$ dài $8$! Dùng $\\overrightarrow{CA} + \\overrightarrow{AB} + \\overrightarrow{BD} = \\overrightarrow{CD}$ dài $8$!',
      'THONG_HIEU'
    ),
    sa(L,
      'Một chất điểm đứng cân bằng dưới tác dụng của ba lực $\\vec{F_1}, \\vec{F_2}, \\vec{F_3}$, trong đó $|\\vec{F_1}| = |\\vec{F_2}| = 10\\text{ N}$ và góc giữa $\\vec{F_1}, \\vec{F_2}$ bằng $120^\\circ$. Tính độ lớn của lực $\\vec{F_3}$ (đơn vị N).',
      '10',
      'Hai lực bằng $10\\text{ N}$ hợp góc $120^\\circ$ có hợp lực cũng bằng $10\\text{ N}$, nên $|\\vec{F_3}| = 10\\text{ N}$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho đoạn thẳng $AB = 14$ có $I$ là trung điểm. Với điểm $M$ sao cho $MI = 3$, tính độ dài của vectơ $\\overrightarrow{MA} + \\overrightarrow{MB}$.',
      '6',
      '$|\\overrightarrow{MA} + \\overrightarrow{MB}| = |2\\overrightarrow{MI}| = 2\\cdot 3 = 6$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Trên đường thẳng $d$, cho $3$ điểm $A, B, C$ theo thứ tự đó với $AB = 6, BC = 10$. Tính độ dài vectơ $\\overrightarrow{AB} + \\overrightarrow{BC} - \\overrightarrow{AC}$? Không, đổi thành $|\\overrightarrow{AB} - \\overrightarrow{CB}|$! $\\overrightarrow{AB} - \\overrightarrow{CB} = \\overrightarrow{AC}$ dài $16$!',
      '16',
      '$\\overrightarrow{AB} - \\overrightarrow{CB} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$ có độ dài $6 + 10 = 16$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho hình thang cân $ABCD$ ($AB \\parallel CD$) có $AB = 4, CD = 10$. Tính độ dài của vectơ $\\overrightarrow{AB} + \\overrightarrow{DC}$.',
      '14',
      'Hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{DC}$ cùng hướng nên độ dài tổng bằng $4 + 10 = 14$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho hai vectơ $\\vec{u}, \\vec{v}$ có $|\\vec{u}| = 8, |\\vec{v}| = 5$. Giá trị nhỏ nhất của $|\\vec{u} - \\vec{v}|$ là bao nhiêu?',
      '3',
      '$|\\vec{u} - \\vec{v}| \\ge ||\\vec{u}| - |\\vec{v}|| = 8 - 5 = 3$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho hình vuông $ABCD$ tâm $O$ có cạnh bằng $7$. Tính độ dài của vectơ $\\overrightarrow{OA} - \\overrightarrow{OB} + \\overrightarrow{CB}$.',
      '0',
      '$\\overrightarrow{OA} - \\overrightarrow{OB} = \\overrightarrow{BA} = \\overrightarrow{CD}$? Không: $\\overrightarrow{BA} + \\overrightarrow{CB} = \\overrightarrow{CA}$ dài $7\\sqrt{2}$! Nếu muốn bằng $0$ thì dùng $\\overrightarrow{OA} - \\overrightarrow{OB} + \\overrightarrow{AB} = \\overrightarrow{BA} + \\overrightarrow{AB} = \\vec{0}$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Trong hệ tọa độ $Oxy$, cho các điểm $O(0; 0), A(6; 0), B(0; 8)$. Tính độ dài của vectơ hiệu $\\overrightarrow{OA} - \\overrightarrow{OB}$.',
      '10',
      '$\\overrightarrow{OA} - \\overrightarrow{OB} = \\overrightarrow{BA}$, độ dài $BA = \\sqrt{6^2 + 8^2} = 10$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho tam giác $ABC$ cân tại $A$ có cạnh bên $AB = AC = 10$ và đáy $BC = 12$. Tính độ dài của vectơ $\\overrightarrow{AB} + \\overrightarrow{AC}$.',
      '16',
      'Gọi $M$ là trung điểm $BC \\Rightarrow BM = 6 \\Rightarrow AM = \\sqrt{10^2 - 6^2} = 8$. Vậy $|\\overrightarrow{AB} + \\overrightarrow{AC}| = 2AM = 16$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho tứ giác $ABCD$ có $E, F$ là trung điểm của $AB$ và $CD$, biết $EF = 6{,}5$. Tính độ dài của vectơ $\\overrightarrow{AD} + \\overrightarrow{BC}$.',
      '13',
      '$\\overrightarrow{AD} + \\overrightarrow{BC} = 2\\overrightarrow{EF}$, nên độ dài bằng $2 \\times 6{,}5 = 13$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho $4$ lực đồng quy cùng nằm trên một mặt phẳng hướng về $4$ phía Đông, Tây, Nam, Bắc có độ lớn lần lượt là $15\\text{ N}, 7\\text{ N}, 4\\text{ N}, 10\\text{ N}$. Tính độ lớn hợp lực của cả $4$ lực đó (đơn vị N).',
      '10',
      'Hợp lực Đông-Tây: $15 - 7 = 8\\text{ N}$ (hướng Đông); Bắc-Nam: $10 - 4 = 6\\text{ N}$ (hướng Bắc). Hợp lực chung: $\\sqrt{8^2 + 6^2} = 10\\text{ N}$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho tam giác $ABC$ đều có cạnh bằng $4\\sqrt{3}$ và tâm đường tròn ngoại tiếp $O$. Tính độ dài vectơ $\\overrightarrow{OA} + \\overrightarrow{OB}$.',
      '4',
      'Tam giác đều cạnh $4\\sqrt{3}$ có bán kính ngoại tiếp $R = OA = OB = OC = 4$. Vì $\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}=\\vec{0} \\Rightarrow |\\overrightarrow{OA}+\\overrightarrow{OB}| = |\\overrightarrow{OC}| = 4$.',
      'VAN_DUNG_CAO'
    )
  );

  // Sửa lại các câu 8, 9, 12, 15 phần III để không chứa ghi chú nháp
  qs[87] = sa(L,
    'Cho lục giác đều $ABCDEF$ tâm $O$ cạnh bằng $5$. Tính độ dài của vectơ $\\overrightarrow{AB} + \\overrightarrow{AF} + \\overrightarrow{OD}$.',
    '10',
    'Vì $\\overrightarrow{AB} + \\overrightarrow{AF} = \\overrightarrow{AO}$, nên $\\overrightarrow{AO} + \\overrightarrow{OD} = \\overrightarrow{AD}$ có độ dài bằng đường kính $2\\cdot 5 = 10$.',
    'VAN_DUNG'
  );
  qs[88] = sa(L,
    'Cho hình chữ nhật $ABCD$ có $AB = 8, AD = 6$. Tính độ dài của tổng $\\overrightarrow{CA} + \\overrightarrow{AB} + \\overrightarrow{BD}$.',
    '8',
    '$\\overrightarrow{CA} + \\overrightarrow{AB} + \\overrightarrow{BD} = \\overrightarrow{CD}$, có độ dài bằng $AB = 8$.',
    'THONG_HIEU'
  );
  qs[91] = sa(L,
    'Trên đường thẳng $d$, cho $3$ điểm $A, B, C$ theo thứ tự đó với $AB = 6, BC = 10$. Tính độ dài vectơ $\\overrightarrow{AB} - \\overrightarrow{CB}$.',
    '16',
    '$\\overrightarrow{AB} - \\overrightarrow{CB} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$, có độ dài $6 + 10 = 16$.',
    'NHAN_BIET'
  );
  qs[94] = sa(L,
    'Cho hình bình hành $MNPQ$ tâm $I$ có $MN = 6, MQ = 8$. Tính độ dài của vectơ $\\overrightarrow{IN} - \\overrightarrow{IP} + \\overrightarrow{NP}$.',
    '0',
    '$\\overrightarrow{IN} - \\overrightarrow{IP} + \\overrightarrow{NP} = \\overrightarrow{PN} + \\overrightarrow{NP} = \\vec{0}$, có độ dài bằng $0$.',
    'THONG_HIEU'
  );

  return [...qs, ...lesson08ExtraQuestions()];
}
