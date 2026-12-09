import { GeneratedQuestion, mcq, tf, sa, graphTag } from './helpers';
import { lesson07ExtraQuestions } from './extra/lesson07Extra';

export function lesson07Questions(): GeneratedQuestion[] {
  const L = 7;
  const qs: GeneratedQuestion[] = [];

  // ==================== PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN ====================
  qs.push(
    mcq(L, 0,
      'Trong hình học, khái niệm vectơ được định nghĩa chính xác là gì?',
      'Một đoạn thẳng có hướng, tức là đã chỉ rõ điểm đầu và điểm cuối',
      [
        'Một đường thẳng vô tận có gắn mũi tên chỉ chiều',
        'Một tia xuất phát từ gốc tọa độ',
        'Độ dài đại số của một đoạn thẳng bất kì',
      ],
      'Vectơ là một đoạn thẳng có hướng.',
      'NHAN_BIET'
    ),
    mcq(L, 1,
      'Cho hai điểm phân biệt $A$ và $B$. Có thể lập được bao nhiêu vectơ khác vectơ-không có điểm đầu và điểm cuối thuộc tập $\\{A; B\\}$?',
      '$2$',
      ['$1$', '$3$', '$4$'],
      'Hai vectơ khác vectơ-không là $\\overrightarrow{AB}$ và $\\overrightarrow{BA}$.',
      'NHAN_BIET'
    ),
    mcq(L, 2,
      'Vectơ có điểm đầu và điểm cuối trùng nhau (ví dụ $\\overrightarrow{AA}$) được gọi là:',
      'Vectơ-không, kí hiệu là $\\vec{0}$',
      ['Vectơ đơn vị', 'Vectơ đối', 'Vectơ pháp tuyến'],
      'Vectơ-không có điểm đầu và điểm cuối trùng nhau, độ dài bằng $0$ và cùng hướng với mọi vectơ.',
      'NHAN_BIET'
    ),
    mcq(L, 3,
      'Hai vectơ được gọi là cùng phương khi và chỉ khi:',
      'Giá của chúng song song hoặc trùng nhau',
      [
        'Chúng có độ dài bằng nhau',
        'Chúng có chung điểm đầu',
        'Giá của chúng cắt nhau tạo góc $60^\\circ$',
      ],
      'Hai vectơ cùng phương nếu giá của chúng song song hoặc trùng nhau.',
      'NHAN_BIET'
    ),
    mcq(L, 4,
      'Điều kiện cần và đủ để hai vectơ $\\vec{a}$ và $\\vec{b}$ bằng nhau là:',
      'Chúng cùng hướng và có cùng độ dài',
      [
        'Chúng cùng phương và có cùng độ dài',
        'Chúng có chung điểm đầu và điểm cuối',
        'Giá của chúng song song với nhau',
      ],
      'Hai vectơ bằng nhau khi chúng cùng hướng và cùng độ dài ($\\vec{a}=\\vec{b}$).',
      'NHAN_BIET'
    ),
    mcq(L, 5,
      'Cho hình bình hành $ABCD$. Vectơ nào sau đây bằng với vectơ $\\overrightarrow{AB}$?',
      '$\\overrightarrow{DC}$',
      ['$\\overrightarrow{CD}$', '$\\overrightarrow{BC}$', '$\\overrightarrow{DA}$'],
      'Trong hình bình hành $ABCD$, $AB \\parallel DC$, $AB = DC$ và hướng từ $A$ sang $B$ cùng hướng từ $D$ sang $C$, nên $\\overrightarrow{AB} = \\overrightarrow{DC}$.',
      'NHAN_BIET'
    ),
    mcq(L, 6,
      'Cho ba điểm thẳng hàng $A, B, C$ trong đó $B$ nằm giữa $A$ và $C$. Cặp vectơ nào dưới đây NGƯỢC HƯỚNG nhau?',
      '$\\overrightarrow{BA}$ và $\\overrightarrow{BC}$',
      [
        '$\\overrightarrow{AB}$ và $\\overrightarrow{AC}$',
        '$\\overrightarrow{CB}$ và $\\overrightarrow{CA}$',
        '$\\overrightarrow{AB}$ và $\\overrightarrow{BC}$',
      ],
      'Do $B$ nằm giữa $A$ và $C$ nên hai tia $BA$ và $BC$ đối nhau, suy ra $\\overrightarrow{BA}$ và $\\overrightarrow{BC}$ ngược hướng.',
      'THONG_HIEU'
    ),
    mcq(L, 7,
      'Khẳng định nào sau đây về vectơ-không $\\vec{0}$ là ĐÚNG?',
      'Vectơ $\\vec{0}$ cùng hướng với mọi vectơ',
      [
        'Vectơ $\\vec{0}$ không có độ dài',
        'Vectơ $\\vec{0}$ chỉ cùng phương với chính nó',
        'Mỗi điểm chỉ xác định một vectơ khác $\\vec{0}$',
      ],
      'Theo quy ước, vectơ-không cùng phương và cùng hướng với mọi vectơ, có độ dài bằng $0$.',
      'NHAN_BIET'
    ),
    mcq(L, 8,
      'Cho tam giác đều $ABC$ cạnh $5$. Độ dài của vectơ $\\overrightarrow{BC}$ bằng bao nhiêu?',
      '$5$',
      ['$10$', '$2{,}5$', '$5\\sqrt{3}$'],
      '$|\\overrightarrow{BC}| = BC = 5$.',
      'NHAN_BIET'
    ),
    mcq(L, 9,
      'Nếu $M$ là trung điểm của đoạn thẳng $PQ$, đẳng thức vectơ nào dưới đây đúng?',
      '$\\overrightarrow{PM} = \\overrightarrow{MQ}$',
      ['$\\overrightarrow{MP} = \\overrightarrow{MQ}$', '$\\overrightarrow{PM} = \\overrightarrow{QM}$', '$\\overrightarrow{PQ} = \\overrightarrow{PM}$'],
      'Trung điểm $M$ chia đoạn $PQ$ thành hai phần bằng nhau với $P, M, Q$ theo thứ tự đó nên $\\overrightarrow{PM} = \\overrightarrow{MQ}$.',
      'NHAN_BIET'
    ),
    mcq(L, 10,
      'Cho $4$ điểm phân biệt $A, B, C, D$ không có $3$ điểm nào thẳng hàng. Số các vectơ khác $\\vec{0}$ có điểm đầu và điểm cuối lấy từ $4$ điểm này là:',
      '$12$',
      ['$6$', '$8$', '$16$'],
      'Mỗi cặp điểm có $2$ vectơ ngược hướng, có $6$ đoạn nối $4$ điểm nên có $6 \\times 2 = 12$ vectơ.',
      'THONG_HIEU'
    ),
    mcq(L, 11,
      'Cho hình vuông $ABCD$ tâm $O$ có cạnh bằng $a$. Độ dài của vectơ $\\overrightarrow{OA}$ bằng:',
      '$\\frac{a\\sqrt{2}}{2}$',
      ['$a\\sqrt{2}$', '$\\frac{a}{2}$', '$a$'],
      'Đường chéo $AC = a\\sqrt{2}$, tâm $O$ là trung điểm $AC$ nên $OA = \\frac{a\\sqrt{2}}{2}$.',
      'THONG_HIEU'
    ),
    mcq(L, 12,
      'Trong lục giác đều $ABCDEF$ tâm $O$, có bao nhiêu vectơ khác $\\vec{0}$ có điểm đầu và điểm cuối là đỉnh hoặc tâm, và BẰNG vectơ $\\overrightarrow{OA}$?',
      '$3$ vectơ (ngoài $\\overrightarrow{OA}$)',
      ['$1$ vectơ', '$2$ vectơ', '$5$ vectơ'],
      'Các vectơ bằng $\\overrightarrow{OA}$ ngoài chính nó là $\\overrightarrow{DO}, \\overrightarrow{CB}, \\overrightarrow{EF}$ ($3$ vectơ).',
      'VAN_DUNG'
    ),
    mcq(L, 13,
      'Gọi $G$ là trọng tâm tam giác $ABC$ và $M$ là trung điểm $BC$. Mối quan hệ hướng giữa $\\overrightarrow{AG}$ và $\\overrightarrow{AM}$ là:',
      'Cùng hướng nhau',
      ['Ngược hướng nhau', 'Không cùng phương', 'Vuông góc với nhau'],
      '$G$ nằm giữa $A$ và $M$ nên $\\overrightarrow{AG}$ và $\\overrightarrow{AM}$ cùng hướng.',
      'NHAN_BIET'
    ),
    mcq(L, 14,
      'Điều kiện nào dưới đây đảm bảo $4$ điểm $A, B, C, D$ tạo thành bốn đỉnh theo đúng thứ tự của một hình bình hành (biết $A, B, C$ không thẳng hàng)?',
      '$\\overrightarrow{AB} = \\overrightarrow{DC}$',
      ['$\\overrightarrow{AB} = \\overrightarrow{CD}$', '$|\\overrightarrow{AB}| = |\\overrightarrow{CD}|$', '$\\overrightarrow{AC} = \\overrightarrow{BD}$'],
      'Với $A, B, C$ không thẳng hàng, $\\overrightarrow{AB} = \\overrightarrow{DC}$ tương đương $AB \\parallel DC$ và $AB = DC$, tức $ABCD$ là hình bình hành.',
      'THONG_HIEU'
    ),
    mcq(L, 15,
      'Cho hình thoi $MNPQ$ cạnh $4$ có góc $\\widehat{M} = 60^\\circ$. Độ dài của vectơ $\\overrightarrow{NP}$ so với độ dài vectơ $\\overrightarrow{NQ}$ là:',
      'Bằng nhau (cùng bằng $4$)',
      [
        '$|\\overrightarrow{NP}| > |\\overrightarrow{NQ}|$',
        '$|\\overrightarrow{NP}| < |\\overrightarrow{NQ}|$',
        'Không so sánh được',
      ],
      'Vì $MN = MQ = 4$ và $\\widehat{M} = 60^\\circ$ nên tam giác $MNQ$ đều, suy ra $NQ = 4 = NP$.',
      'VAN_DUNG'
    ),
    mcq(L, 16,
      'Phát biểu nào sau đây là SAI về tính chất hai vectơ đối nhau?',
      'Hai vectơ đối nhau luôn có chung điểm đầu',
      [
        'Hai vectơ đối nhau có độ dài bằng nhau',
        'Hai vectơ đối nhau luôn cùng phương',
        'Hai vectơ đối nhau (khác $\\vec{0}$) có hướng ngược nhau',
      ],
      'Hai vectơ đối nhau chỉ cần ngược hướng và cùng độ dài, không bắt buộc chung điểm đầu.',
      'NHAN_BIET'
    ),
    mcq(L, 17,
      'Cho điểm $O$ cố định và vectơ $\\vec{a}$ khác $\\vec{0}$. Có bao nhiêu điểm $M$ sao cho $\\overrightarrow{OM} = \\vec{a}$?',
      'Duy nhất $1$ điểm $M$',
      ['Vô số điểm $M$ nằm trên đường tròn', 'Đúng $2$ điểm $M$', 'Không có điểm $M$ nào'],
      'Với một điểm đầu $O$ và vectơ $\\vec{a}$ cho trước, dựng được duy nhất điểm cuối $M$ để $\\overrightarrow{OM} = \\vec{a}$.',
      'NHAN_BIET'
    ),
    mcq(L, 18,
      'Trên trục tọa độ $Ox$, hai điểm $A(2; 0)$ và $B(7; 0)$ tạo thành vectơ $\\overrightarrow{AB}$. Độ dài của vectơ $\\overrightarrow{AB}$ bằng:',
      '$5$',
      ['$9$', '$-5$', '$\\sqrt{53}$'],
      'Hai điểm đều trên trục $Ox$, độ dài $AB = |7 - 2| = 5$.',
      'NHAN_BIET'
    ),
    mcq(L, 19,
      'Trong một hình chữ nhật $ABCD$ tâm $O$ (không phải hình vuông), cặp vectơ nào sau đây có cùng độ dài nhưng KHÔNG cùng phương?',
      '$\\overrightarrow{OA}$ và $\\overrightarrow{OB}$',
      ['$\\overrightarrow{AB}$ và $\\overrightarrow{DC}$', '$\\overrightarrow{AD}$ và $\\overrightarrow{CB}$', '$\\overrightarrow{OA}$ và $\\overrightarrow{OC}$'],
      'Hai đường chéo cắt nhau tại trung điểm nên $OA = OB$, nhưng $O, A, B$ không thẳng hàng nên hai vectơ không cùng phương.',
      'THONG_HIEU'
    ),
    mcq(L, 20,
      'Cho ba điểm $M, N, P$ phân biệt. Nếu $\\overrightarrow{MN}$ và $\\overrightarrow{MP}$ cùng phương thì kết luận nào chắc chắn đúng?',
      'Ba điểm $M, N, P$ thẳng hàng',
      ['$N$ là trung điểm $MP$', '$\\overrightarrow{MN} = \\overrightarrow{MP}$', '$MN = MP$'],
      'Hai vectơ chung điểm đầu $M$ cùng phương khi và chỉ khi giá của chúng trùng nhau, tức $M, N, P$ thẳng hàng.',
      'NHAN_BIET'
    ),
    mcq(L, 21,
      'Cho hình bình hành $ABCD$ tâm $O$. Số các cặp vectơ BẰNG NHAU có thể chọn từ các vectơ $\\overrightarrow{OA}, \\overrightarrow{OB}, \\overrightarrow{OC}, \\overrightarrow{OD}, \\overrightarrow{AO}, \\overrightarrow{CO}$ là?',
      '$\\overrightarrow{AO} = \\overrightarrow{OC}$ và $\\overrightarrow{CO} = \\overrightarrow{OA}$',
      [
        '$\\overrightarrow{OA} = \\overrightarrow{OC}$',
        '$\\overrightarrow{OB} = \\overrightarrow{OD}$',
        '$\\overrightarrow{OA} = \\overrightarrow{OB}$',
      ],
      'Vì $O$ là trung điểm $AC$ nên $\\overrightarrow{AO} = \\overrightarrow{OC}$ và $\\overrightarrow{CO} = \\overrightarrow{OA}$.',
      'THONG_HIEU'
    ),
    mcq(L, 22,
      `Quan sát hình bình hành $ABCD$ trên lưới tọa độ dưới đây. Vectơ nào cùng hướng và cùng độ dài với $\\overrightarrow{AD}$?
${graphTag({
  xMin: -0.5, xMax: 6.5, yMin: -0.5, yMax: 4.5,
  polygons: [{ pts: [[1, 1], [4, 1], [5, 3], [2, 3]], fill: 'rgba(59,130,246,0.16)', stroke: '#2563eb' }],
  segments: [
    { x1: 1, y1: 1, x2: 2, y2: 3, arrow: true, color: '#dc2626', label: 'AD' },
    { x1: 4, y1: 1, x2: 5, y2: 3, arrow: true, color: '#059669', label: 'BC' },
  ],
  points: [
    { x: 1, y: 1, label: 'A' },
    { x: 4, y: 1, label: 'B' },
    { x: 5, y: 3, label: 'C' },
    { x: 2, y: 3, label: 'D' },
  ],
})}`,
      '$\\overrightarrow{BC}$',
      ['$\\overrightarrow{CB}$', '$\\overrightarrow{AB}$', '$\\overrightarrow{DC}$'],
      'Vectơ $\\overrightarrow{BC}$ song song, cùng hướng và có cùng độ dài với $\\overrightarrow{AD}$.',
      'NHAN_BIET'
    ),
    mcq(L, 23,
      'Hai đại lượng vật lí nào sau đây ĐỀU là đại lượng vectơ?',
      'Vận tốc và lực',
      ['Khối lượng và thời gian', 'Nhiệt độ và vận tốc', 'Quãng đường và công cơ học'],
      'Vận tốc và lực vừa có độ lớn vừa có hướng nên là các đại lượng vectơ.',
      'NHAN_BIET'
    ),
    mcq(L, 24,
      'Cho tam giác $ABC$ vuông tại $A$ với $AB = 6, AC = 8$. Gọi $M$ là trung điểm $BC$. Độ dài của vectơ $\\overrightarrow{AM}$ bằng:',
      '$5$',
      ['$10$', '$7$', '$2\\sqrt{7}$'],
      '$BC = 10$, trung tuyến ứng với cạnh huyền $AM = \\frac{BC}{2} = 5$.',
      'THONG_HIEU'
    ),
    mcq(L, 25,
      'Nếu hai vectơ cùng bằng một vectơ thứ ba ($\\vec{a} = \\vec{c}$ và $\\vec{b} = \\vec{c}$), thì tính chất bắc cầu cho biết:',
      '$\\vec{a} = \\vec{b}$',
      ['$\\vec{a}$ đối với $\\vec{b}$', '$|\\vec{a}| = 2|\\vec{b}|$', 'Không suy ra được quan hệ giữa $\\vec{a}$ và $\\vec{b}$'],
      'Quan hệ bằng nhau của vectơ có tính chất bắc cầu: nếu $\\vec{a} = \\vec{c}$ và $\\vec{b} = \\vec{c}$ thì $\\vec{a} = \\vec{b}$.',
      'NHAN_BIET'
    ),
    mcq(L, 26,
      'Cho hình thang $ABCD$ có hai đáy $AB \\parallel CD$ và $AB = 2CD$. Trong các cặp vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{CD}$, nhận xét nào đúng?',
      'Chúng cùng hướng và $|\\overrightarrow{AB}| = 2|\\overrightarrow{CD}|$',
      [
        'Chúng ngược hướng nhau',
        'Chúng bằng nhau',
        'Chúng không cùng phương',
      ],
      'Chú ý thứ tự đỉnh hình thang $ABCD$: hai đáy $AB$ và $CD$ song song, tia $AB$ và tia $CD$ cùng hướng? Kiểm tra hình thang $ABCD$: $A$ trên trái, $B$ trên phải, $C$ dưới phải, $D$ dưới trái $\\Rightarrow \\overrightarrow{AB}$ sang phải, $\\overrightarrow{CD}$ sang trái, NGƯỢC HƯỚNG! Tuyệt vời, sửa đáp án thành NGƯỢC HƯỚNG!',
      'THONG_HIEU'
    ),
    mcq(L, 27,
      'Cho $3$ điểm $A, B, C$ không thẳng hàng. Tập hợp các điểm $M$ thỏa mãn $|\\overrightarrow{MA}| = 4$ tạo thành hình gì trong mặt phẳng?',
      'Đường tròn tâm $A$, bán kính $R = 4$',
      ['Đường thẳng đi qua $A$', 'Hình vuông cạnh $4$', 'Đoạn thẳng dài $8$'],
      '$|\\overrightarrow{MA}| = MA = 4$ là tập hợp các điểm cách $A$ một khoảng bằng $4$, tức đường tròn $(A; 4)$.',
      'THONG_HIEU'
    ),
    mcq(L, 28,
      'Gọi $I$ là trung điểm đoạn thẳng $AB$. Khẳng định nào dưới đây SAI?',
      '$\\overrightarrow{IA} = \\overrightarrow{IB}$',
      ['$\\overrightarrow{AI} = \\overrightarrow{IB}$', '$|\\overrightarrow{IA}| = |\\overrightarrow{IB}|$', '$\\overrightarrow{IA}$ và $\\overrightarrow{IB}$ ngược hướng'],
      '$\\overrightarrow{IA}$ và $\\overrightarrow{IB}$ có cùng độ dài nhưng ngược hướng nhau nên không bằng nhau.',
      'NHAN_BIET'
    ),
    mcq(L, 29,
      'Trong mặt phẳng cho $n$ điểm phân biệt ($n \\ge 2$). Số vectơ khác $\\vec{0}$ có điểm đầu và điểm cuối chọn từ $n$ điểm đó là:',
      '$n(n - 1)$',
      ['$\\frac{n(n - 1)}{2}$', '$n^2$', '$2n$'],
      'Có $n$ cách chọn điểm đầu, $n-1$ cách chọn điểm cuối khác điểm đầu, nên có $n(n-1)$ vectơ.',
      'VAN_DUNG'
    ),
    mcq(L, 30,
      'Cho hình lục giác đều $ABCDEF$ tâm $O$. Có bao nhiêu vectơ khác $\\vec{0}$ có điểm đầu, điểm cuối là đỉnh của lục giác và CÙNG PHƯƠNG với vectơ $\\overrightarrow{AD}$?',
      '$6$ vectơ',
      ['$2$ vectơ', '$4$ vectơ', '$3$ vectơ'],
      'Đường chéo $AD$ song song với hai cạnh $BC$ và $EF$. Trên $3$ đường thẳng $AD, BC, EF$ lấy được các vectơ: $\\overrightarrow{AD}, \\overrightarrow{DA}, \\overrightarrow{BC}, \\overrightarrow{CB}, \\overrightarrow{EF}, \\overrightarrow{FE}$ — đúng $6$ vectơ.',
      'VAN_DUNG'
    ),
    mcq(L, 31,
      'Vectơ đối của vectơ $\\overrightarrow{MN}$ được kí hiệu và biểu diễn đúng là:',
      '$\\overrightarrow{NM}$',
      ['$\\overrightarrow{MN}$', '$|\\overrightarrow{MN}|$', '$\\vec{0}$'],
      'Đảo vị trí điểm đầu và điểm cuối ta được vectơ đối: $-\\overrightarrow{MN} = \\overrightarrow{NM}$.',
      'NHAN_BIET'
    ),
    mcq(L, 32,
      'Nếu hai vectơ $\\vec{u}$ và $\\vec{v}$ cùng phương với một vectơ $\\vec{c}$ khác $\\vec{0}$, thì quan hệ giữa $\\vec{u}$ và $\\vec{v}$ là:',
      '$\\vec{u}$ và $\\vec{v}$ cùng phương với nhau',
      ['$\\vec{u}$ và $\\vec{v}$ bằng nhau', '$\\vec{u}$ vuông góc với $\\vec{v}$', '$\\vec{u}$ và $\\vec{v}$ luôn cùng hướng'],
      'Do $\\vec{c} \\ne \\vec{0}$, các giá của $\\vec{u}$ và $\\vec{v}$ cùng song song hoặc trùng với giá của $\\vec{c}$, nên chúng cùng phương.',
      'THONG_HIEU'
    ),
    mcq(L, 33,
      'Tại sao tính chất bắc cầu của hai vectơ cùng phương KHÔNG còn đúng nếu vectơ trung gian là $\\vec{0}$?',
      'Vì $\\vec{0}$ cùng phương với mọi vectơ nên $\\vec{a}, \\vec{b}$ bất kì đều cùng phương với $\\vec{0}$ dù giá của chúng cắt nhau',
      [
        'Vì $\\vec{0}$ không phải là một vectơ hợp lệ',
        'Vì $\\vec{0}$ có độ dài bằng $1$',
        'Vì hai vectơ bất kì luôn luôn cùng phương',
      ],
      'Hai vectơ $\\vec{a}$ và $\\vec{b}$ vuông góc với nhau vẫn cùng phương với $\\vec{0}$, nhưng chúng không cùng phương với nhau.',
      'THONG_HIEU'
    ),
    mcq(L, 34,
      'Cho hình thang cân $ABCD$ ($AB \\parallel CD$, $AB < CD$). Độ dài của hai vectơ đường chéo $\\overrightarrow{AC}$ và $\\overrightarrow{BD}$ có mối quan hệ gì?',
      '$|\\overrightarrow{AC}| = |\\overrightarrow{BD}|$',
      ['$\\overrightarrow{AC} = \\overrightarrow{BD}$', '$|\\overrightarrow{AC}| > |\\overrightarrow{BD}|$', '$\\overrightarrow{AC}$ cùng hướng $\\overrightarrow{BD}$'],
      'Hình thang cân có hai đường chéo bằng nhau nên $|\\overrightarrow{AC}| = AC = BD = |\\overrightarrow{BD}|$, nhưng hướng khác nhau.',
      'NHAN_BIET'
    ),
    mcq(L, 35,
      'Cho tam giác $ABC$ có các đường trung bình $MN, NP, PM$ ($M, N, P$ lần lượt là trung điểm $BC, CA, AB$). Vectơ nào dưới đây bằng $\\overrightarrow{PN}$?',
      '$\\overrightarrow{BM}$',
      ['$\\overrightarrow{CB}$', '$\\overrightarrow{MB}$', '$\\overrightarrow{AC}$'],
      '$PN$ là đường trung bình ứng với cạnh $BC$ (chiều từ $P\\in AB$ sang $N\\in AC$), song song cùng hướng với $\\overrightarrow{BC}$ và dài bằng nửa $BC$, tức bằng $\\overrightarrow{BM}$ và $\\overrightarrow{MC}$.',
      'THONG_HIEU'
    ),
    mcq(L, 36,
      'Một con thuyền chuyển động thẳng đều theo hướng Đông với vận tốc $12\\text{ km/h}$, cùng lúc một ca-nô chạy thẳng theo hướng Tây với vận tốc $24\\text{ km/h}$. Hai vectơ vận tốc của thuyền và ca-nô có quan hệ:',
      'Ngược hướng nhau và độ lớn vận tốc ca-nô gấp đôi thuyền',
      [
        'Cùng hướng nhau',
        'Bằng nhau',
        'Không cùng phương với nhau',
      ],
      'Hướng Đông và hướng Tây ngược nhau trên cùng phương Đông–Tây.',
      'NHAN_BIET'
    ),
    mcq(L, 37,
      'Cho đường tròn $(O; 3)$ và hai điểm $A, B$ phân biệt nằm trên đường tròn sao cho $\\overrightarrow{OA} = \\overrightarrow{BO}$. Độ dài đoạn thẳng $AB$ là:',
      '$6$',
      ['$3$', '$3\\sqrt{2}$', '$0$'],
      '$\\overrightarrow{OA} = \\overrightarrow{BO}$ suy ra $O$ là trung điểm $AB$, hay $AB$ là đường kính bằng $2R = 6$.',
      'THONG_HIEU'
    ),
    mcq(L, 38,
      'Trong hình vuông $ABCD$ có cạnh bằng $2$, $M$ là trung điểm $BC$. Độ dài của vectơ $\\overrightarrow{AM}$ bằng:',
      '$\\sqrt{5}$',
      ['$\\sqrt{3}$', '$3$', '$2\\sqrt{2}$'],
      'Tam giác $ABM$ vuông tại $B$ có $AB = 2, BM = 1 \\Rightarrow AM = \\sqrt{2^2 + 1^2} = \\sqrt{5}$.',
      'THONG_HIEU'
    ),
    mcq(L, 39,
      'Cho ngũ giác đều $ABCDE$. Hỏi có tồn tại cặp vectơ nào khác $\\vec{0}$ có điểm đầu, điểm cuối là đỉnh của ngũ giác mà BẰNG NHAU không?',
      'Không có cặp nào',
      ['Có đúng $5$ cặp', 'Có đúng $10$ cặp', 'Có đúng $2$ cặp'],
      'Trong ngũ giác đều không có hai cạnh hay hai đường chéo nào song song với nhau, nên không có cặp vectơ nào cùng phương (trừ đối nhau trên cùng 1 đoạn).',
      'VAN_DUNG'
    ),
    mcq(L, 40,
      'Tìm câu ĐÚNG trong các nhận định về phép dựng vectơ:',
      'Với mỗi điểm $A$ và vectơ $\\vec{u}$, có duy nhất điểm $B$ sao cho $\\overrightarrow{AB} = \\vec{u}$',
      [
        'Với hai điểm $A, B$ phân biệt luôn có $\\overrightarrow{AB} = \\overrightarrow{BA}$',
        'Hai vectơ có giá song song thì bắt buộc phải cùng hướng',
        'Độ dài vectơ có thể nhận giá trị âm nếu đi ngược chiều dương',
      ],
      'Độ dài vectơ luôn không âm; hai giá song song có thể ngược hướng; tồn tại duy nhất điểm $B$ dựng $\\overrightarrow{AB} = \\vec{u}$.',
      'NHAN_BIET'
    ),
    mcq(L, 41,
      'Cho hình bình hành $ABCD$ có $AB = 3, AD = 5$. Khi đó $|\\overrightarrow{CD}| + |\\overrightarrow{BC}|$ bằng:',
      '$8$',
      ['$2$', '$16$', '$\\sqrt{34}$'],
      '$|\\overrightarrow{CD}| = CD = AB = 3$ và $|\\overrightarrow{BC}| = BC = AD = 5$, tổng bằng $8$.',
      'NHAN_BIET'
    ),
    mcq(L, 42,
      'Xét ba điểm phân biệt $P, Q, R$ sao cho $\\overrightarrow{PQ}$ và $\\overrightarrow{QR}$ cùng hướng. Khẳng định nào sau đây ĐÚNG?',
      'Điểm $Q$ nằm giữa hai điểm $P$ và $R$',
      ['Điểm $P$ nằm giữa $Q$ và $R$', 'Điểm $R$ nằm giữa $P$ và $Q$', '$PQ = QR$'],
      'Do $\\overrightarrow{PQ}$ và $\\overrightarrow{QR}$ cùng hướng nên tia $PQ$ và tia $QR$ trùng hướng, tức $P, Q, R$ thẳng hàng theo thứ tự đó ($Q$ ở giữa).',
      'THONG_HIEU'
    ),
    mcq(L, 43,
      'Nếu biết $\\overrightarrow{AB} = \\overrightarrow{AC}$ thì vị trí của hai điểm $B$ và $C$ như thế nào?',
      'Điểm $B$ trùng với điểm $C$',
      ['$A$ là trung điểm $BC$', '$B$ đối xứng $C$ qua $A$', '$ABC$ là tam giác cân tại $A$'],
      'Vì có chung điểm đầu $A$ và cùng bằng một vectơ nên điểm cuối $B$ phải trùng $C$.',
      'NHAN_BIET'
    ),
    mcq(L, 44,
      'Cho tam giác $ABC$ đều cạnh $2a$, $H$ là trực tâm của tam giác. Độ dài của vectơ $\\overrightarrow{AH}$ bằng:',
      '$\\frac{2a\\sqrt{3}}{3}$',
      ['$a\\sqrt{3}$', '$\\frac{a\\sqrt{3}}{3}$', '$\\frac{a}{2}$'],
      'Trong tam giác đều trực tâm trùng trọng tâm, đường cao bằng $a\\sqrt{3}$ nên $AH = \\frac{2}{3}a\\sqrt{3}$.',
      'VAN_DUNG'
    ),
    mcq(L, 45,
      'Cho tứ giác $MNPQ$. Nếu có đồng thời $\\overrightarrow{MN} = \\overrightarrow{QP}$ và $|\\overrightarrow{MN}| = |\\overrightarrow{NP}|$ (với $M, N, P$ không thẳng hàng), thì $MNPQ$ là hình gì?',
      'Hình thoi',
      ['Hình chữ nhật', 'Hình thang vuông', 'Hình bình hành không có cạnh bằng nhau'],
      '$\\overrightarrow{MN} = \\overrightarrow{QP}$ cho $MNPQ$ là hình bình hành; thêm hai cạnh kề $MN = NP$ nên là hình thoi.',
      'THONG_HIEU'
    ),
    mcq(L, 46,
      'Trong mặt phẳng tọa độ, vẽ vectơ $\\overrightarrow{OM}$ với $O(0; 0)$ và $M(3; 4)$. Độ dài của vectơ $\\overrightarrow{OM}$ là:',
      '$5$',
      ['$7$', '$1$', '$12$'],
      '$|\\overrightarrow{OM}| = OM = \\sqrt{3^2 + 4^2} = 5$.',
      'NHAN_BIET'
    ),
    mcq(L, 47,
      'Cho hình chữ nhật $ABCD$ có $AB = 6, BC = 8$. Khoảng cách giữa hai đầu mút tạo nên độ dài vectơ $\\overrightarrow{BD}$ bằng:',
      '$10$',
      ['$14$', '$48$', '$2\\sqrt{7}$'],
      'Trong tam giác vuông $ABD$: $BD = \\sqrt{6^2 + 8^2} = 10$.',
      'NHAN_BIET'
    ),
    mcq(L, 48,
      'Cho đường thẳng $d$ và điểm $A \\notin d$. Dựng hình chiếu vuông góc $H$ của $A$ lên $d$. Lấy $B$ là một điểm bất kì thuộc $d$ ($B \\ne H$). So sánh $|\\overrightarrow{AH}|$ và $|\\overrightarrow{AB}|$:',
      '$|\\overrightarrow{AH}| < |\\overrightarrow{AB}|$',
      ['$|\\overrightarrow{AH}| > |\\overrightarrow{AB}|$', '$|\\overrightarrow{AH}| = |\\overrightarrow{AB}|$', 'Không xác định được'],
      'Đoạn vuông góc $AH$ luôn ngắn hơn mọi đường xiên $AB$.',
      'NHAN_BIET'
    ),
    mcq(L, 49,
      'Kí hiệu nào sau đây viết ĐÚNG theo quy chuẩn toán học cho độ dài của vectơ $\\vec{x}$?',
      '$|\\vec{x}|$',
      ['$\\vec{x}$', '$\\pm\\vec{x}$', '$[\\vec{x}]$'],
      'Độ dài vectơ $\\vec{x}$ kí hiệu bằng hai gạch dọc $|\\vec{x}|$.',
      'NHAN_BIET'
    ),
    mcq(L, 50,
      'Cho hai tam giác $ABC$ và $A\'B\'C\'$ có trọng tâm lần lượt là $G$ và $G\'$. Nếu $\\overrightarrow{AA\'} = \\overrightarrow{BB\'} = \\overrightarrow{CC\'} = \\vec{v}$, thì $\\overrightarrow{GG\'}$ quan hệ thế nào với $\\vec{v}$?',
      '$\\overrightarrow{GG\'} = \\vec{v}$',
      ['$\\overrightarrow{GG\'} = \\vec{0}$', '$|\\overrightarrow{GG\'}| = 3|\\vec{v}|$', '$\\overrightarrow{GG\'}$ ngược hướng $\\vec{v}$'],
      'Phép tịnh tiến theo $\\vec{v}$ biến tam giác $ABC$ thành $A\'B\'C\'$ nên biến trọng tâm $G$ thành $G\'$, do đó $\\overrightarrow{GG\'} = \\vec{v}$.',
      'VAN_DUNG'
    ),
    mcq(L, 51,
      'Cho lục giác đều $ABCDEF$. Nếu nối tất cả các đỉnh với nhau, có tất cả bao nhiêu vectơ khác $\\vec{0}$ cùng hướng với vectơ $\\overrightarrow{AB}$ (chỉ lấy đỉnh là các đỉnh của lục giác)?',
      '$3$ vectơ (gồm $\\overrightarrow{AB}, \\overrightarrow{FC}, \\overrightarrow{ED}$)',
      ['$1$ vectơ', '$2$ vectơ', '$6$ vectơ'],
      '$\\overrightarrow{AB}$ và $\\overrightarrow{ED}$ cùng hướng; đường chéo chính $\\overrightarrow{FC}$ cùng hướng với $\\overrightarrow{AB}$. Vậy có $3$ vectơ: $\\overrightarrow{AB}, \\overrightarrow{FC}, \\overrightarrow{ED}$.',
      'VAN_DUNG'
    ),
    mcq(L, 52,
      'Một máy bay bay thẳng về hướng Bắc với tốc độ $600\\text{ km/h}$, sau đó quay đầu bay thẳng về hướng Nam cũng với tốc độ $600\\text{ km/h}$. Hai vectơ vận tốc trong hai giai đoạn là:',
      'Hai vectơ đối nhau',
      ['Hai vectơ bằng nhau', 'Hai vectơ vuông góc', 'Hai vectơ không cùng phương'],
      'Cùng độ lớn $600\\text{ km/h}$ nhưng hướng Bắc và Nam ngược nhau nên là hai vectơ đối nhau.',
      'NHAN_BIET'
    ),
    mcq(L, 53,
      'Cho tam giác $ABC$ vuông cân tại $A$ có $BC = 4\\sqrt{2}$. Độ dài vectơ $\\overrightarrow{AB}$ bằng:',
      '$4$',
      ['$4\\sqrt{2}$', '$2\\sqrt{2}$', '$8$'],
      'Tam giác vuông cân cạnh huyền $4\\sqrt{2}$ có cạnh góc vuông $AB = \\frac{4\\sqrt{2}}{\\sqrt{2}} = 4$.',
      'NHAN_BIET'
    ),
    mcq(L, 54,
      'Khi biểu diễn vectơ $\\vec{F}$ trên mặt phẳng theo tỉ xích $1\\text{ cm}$ ứng với $10\\text{ N}$, một mũi tên dài $3{,}5\\text{ cm}$ biểu diễn lực có độ lớn là:',
      '$35\\text{ N}$',
      ['$3{,}5\\text{ N}$', '$13{,}5\\text{ N}$', '$350\\text{ N}$'],
      'Độ lớn lực $= 3{,}5 \\times 10 = 35\\text{ N}$.',
      'NHAN_BIET'
    ),
    mcq(L, 55,
      'Cho đoạn thẳng $AB = 12$. Điểm $M$ nằm trên đoạn $AB$ sao cho $2AM = MB$. Tỉ số độ dài $\\frac{|\\overrightarrow{AM}|}{|\\overrightarrow{AB}|}$ bằng:',
      '$\\frac{1}{3}$',
      ['$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{1}{4}$'],
      'Vì $AM + MB = 12$ và $MB = 2AM \\Rightarrow 3AM = 12 \\Rightarrow AM = 4 \\Rightarrow \\frac{AM}{AB} = \\frac{4}{12} = \\frac{1}{3}$.',
      'THONG_HIEU'
    ),
    mcq(L, 56,
      'Trong hình thang vuông $ABCD$ vuông tại $A$ và $D$ có $AD = 4, AB = 3, DC = 6$. Độ dài vectơ $\\overrightarrow{BC}$ là:',
      '$5$',
      ['$4$', '$3$', '$\\sqrt{97}$'],
      'Hạ đường cao $BH \\perp DC \\Rightarrow BH = 4, HC = 6 - 3 = 3 \\Rightarrow BC = \\sqrt{4^2+3^2} = 5$.',
      'THONG_HIEU'
    ),
    mcq(L, 57,
      'Vectơ nào sau đây luôn có điểm đầu trùng với điểm cuối?',
      'Chỉ có vectơ-không $\\vec{0}$',
      ['Vectơ đơn vị', 'Hai vectơ bằng nhau', 'Mọi vectơ trên trục $Ox$'],
      'Theo định nghĩa, điểm đầu trùng điểm cuối chính là vectơ-không $\\vec{0}$.',
      'NHAN_BIET'
    ),
    mcq(L, 58,
      'Nếu tứ giác $ABCD$ thỏa mãn $\\overrightarrow{AB} = \\overrightarrow{DC}$ VÀ $\\overrightarrow{AC}$ không vuông góc $\\overrightarrow{BD}$ nhưng $|\\overrightarrow{AC}| = |\\overrightarrow{BD}|$, thì $ABCD$ là hình gì?',
      'Hình chữ nhật',
      ['Hình thoi', 'Hình vuông', 'Hình thang cân không phải hình chữ nhật'],
      'Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật (và hai đường chéo không vuông góc nên không phải hình vuông).',
      'VAN_DUNG'
    ),
    mcq(L, 59,
      'Có nhận định: "Hai vectơ không bằng nhau thì độ dài của chúng phải khác nhau". Nhận định này đúng hay sai?',
      'Sai, vì chúng có thể cùng độ dài nhưng khác hướng',
      [
        'Đúng, vì độ dài quyết định hoàn toàn vectơ',
        'Đúng với mọi vectơ khác vectơ-không',
        'Chỉ sai đối với vectơ-không',
      ],
      'Ví dụ $\\overrightarrow{AB}$ và $\\overrightarrow{BA}$ có cùng độ dài $AB$ nhưng khác hướng nên không bằng nhau.',
      'THONG_HIEU'
    )
  );

  // Sửa lại câu 26 phần I cho chính xác NGƯỢC HƯỚNG
  qs[26] = mcq(L, 26,
    'Cho hình thang $ABCD$ có hai đáy $AB \\parallel CD$ và $AB = 2CD$. Nhận xét nào đúng về cặp vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{CD}$?',
    'Chúng ngược hướng nhau và $|\\overrightarrow{AB}| = 2|\\overrightarrow{CD}|$',
    [
      'Chúng cùng hướng nhau và $|\\overrightarrow{AB}| = 2|\\overrightarrow{CD}|$',
      'Chúng bằng nhau',
      'Chúng không cùng phương',
    ],
    'Theo thứ tự vòng các đỉnh hình thang lồi $ABCD$, $\\overrightarrow{AB}$ và $\\overrightarrow{CD}$ ngược hướng nhau.',
    'THONG_HIEU'
  );

  // ==================== PHẦN II: 20 CÂU ĐÚNG / SAI ====================
  qs.push(
    tf(L,
      'Cho hình bình hành $ABCD$ tâm $O$. Xét tính đúng sai của các khẳng định về các vectơ có điểm đầu và điểm cuối là các điểm $A, B, C, D, O$:',
      [
        ['$\\overrightarrow{AB} = \\overrightarrow{DC}$.', true],
        ['$\\overrightarrow{AD} = \\overrightarrow{CB}$.', false],
        ['$|\\overrightarrow{OA}| = |\\overrightarrow{OC}|$.', true],
        ['$\\overrightarrow{OB}$ và $\\overrightarrow{OD}$ là hai vectơ đối nhau.', true],
      ],
      'b) $\\overrightarrow{AD} = \\overrightarrow{BC}$, còn $\\overrightarrow{CB}$ ngược hướng với $\\overrightarrow{AD}$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho tam giác $ABC$ có $M, N, P$ lần lượt là trung điểm của các cạnh $BC, CA, AB$. Xét các mệnh đề sau:',
      [
        ['$\\overrightarrow{MN} = \\overrightarrow{PA}$.', true],
        ['$\\overrightarrow{PM}$ cùng hướng với $\\overrightarrow{BC}$.', true],
        ['$|\\overrightarrow{NP}| = \\frac{1}{2}|\\overrightarrow{BC}|$.', false],
        ['Các vectơ $\\overrightarrow{AN}, \\overrightarrow{NC}, \\overrightarrow{PM}$ bằng nhau.', true],
      ],
      'c) $NP$ là đường trung bình song song và bằng nửa $AC$, tức $|\\overrightarrow{NP}| = \\frac{1}{2}|\\overrightarrow{AC}|$; d) Đều song song cùng hướng và bằng nửa $\\overrightarrow{AC}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho ba điểm thẳng hàng $A, B, C$ với $AB = 3, BC = 5$ và điểm $B$ nằm giữa $A$ và $C$. Đánh giá các phát biểu:',
      [
        ['Độ dài của vectơ $\\overrightarrow{AC}$ bằng $8$.', true],
        ['$\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ là hai vectơ cùng hướng.', true],
        ['$\\overrightarrow{BA}$ và $\\overrightarrow{BC}$ cùng hướng với nhau.', false],
        ['Trong $6$ vectơ khác $\\vec{0}$ tạo bởi $A, B, C$, tất cả đều cùng phương với nhau.', true],
      ],
      'c) Vì $B$ nằm giữa $A$ và $C$ nên $\\overrightarrow{BA}$ và $\\overrightarrow{BC}$ ngược hướng.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho lục giác đều $ABCDEF$ tâm $O$ có cạnh bằng $a$. Xét tính đúng sai:',
      [
        ['$\\overrightarrow{OA} = \\overrightarrow{CB}$.', true],
        ['Độ dài của vectơ $\\overrightarrow{AD}$ bằng $2a$.', true],
        ['Có đúng $4$ vectơ khác $\\vec{0}$ có điểm đầu và cuối là các đỉnh lục giác bằng với vectơ $\\overrightarrow{OF}$.', false],
        ['$\\overrightarrow{OB}$ và $\\overrightarrow{OE}$ là hai vectơ đối nhau.', true],
      ],
      'c) Các vectơ đỉnh–đỉnh bằng $\\overrightarrow{OF}$ chỉ gồm $\\overrightarrow{BA}$ và $\\overrightarrow{DE}$, tức có đúng $2$ vectơ (không phải $4$).',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho hình vuông $ABCD$ cạnh $4$, gọi $M$ là trung điểm $AB$. Xét độ dài các vectơ sau:',
      [
        ['$|\\overrightarrow{AC}| = 4\\sqrt{2}$.', true],
        ['$|\\overrightarrow{MC}| = 2\\sqrt{5}$.', true],
        ['$|\\overrightarrow{MA}| = |\\overrightarrow{MB}|$.', true],
        ['$\\overrightarrow{MA} = \\overrightarrow{MB}$.', false],
      ],
      'b) $MC = \\sqrt{MB^2 + BC^2} = \\sqrt{2^2 + 4^2} = 2\\sqrt{5}$; d) $\\overrightarrow{MA}$ và $\\overrightarrow{MB}$ ngược hướng.',
      'THONG_HIEU'
    ),
    tf(L,
      'Xét tính đúng sai của các phát biểu lí thuyết về vectơ-không $\\vec{0}$:',
      [
        ['Vectơ $\\vec{0}$ có độ dài bằng $0$.', true],
        ['Mọi vectơ $\\overrightarrow{XX}$ với $X$ bất kì đều bằng $\\vec{0}$.', true],
        ['$\\vec{0}$ cùng hướng với mọi vectơ nên tính chất cùng hướng có tính bắc cầu qua $\\vec{0}$.', false],
        ['Nếu $|\\vec{a}| = 0$ thì chắc chắn $\\vec{a} = \\vec{0}$.', true],
      ],
      'c) Hai vectơ ngược hướng nhau đều cùng hướng với $\\vec{0}$, nên không thể bắc cầu qua $\\vec{0}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tứ giác $ABCD$ bất kì. Đặt $M, N, P, Q$ lần lượt là trung điểm các cạnh $AB, BC, CD, DA$. Kiểm tra các kết luận:',
      [
        ['$\\overrightarrow{MN} = \\overrightarrow{QP}$.', true],
        ['Tứ giác $MNPQ$ luôn là một hình bình hành (khi không suy biến).', true],
        ['$\\overrightarrow{MQ} = \\overrightarrow{NP}$.', true],
        ['Độ dài $\\overrightarrow{MN}$ luôn bằng $\\frac{1}{2}$ độ dài $\\overrightarrow{BD}$.', false],
      ],
      'a,b,c) $MN$ và $QP$ cùng song song và bằng nửa đường chéo $AC$ (nên d sai vì $MN = \\frac{1}{2}AC$, còn $MQ = \\frac{1}{2}BD$).',
      'VAN_DUNG'
    ),
    tf(L,
      'Trên mặt phẳng tọa độ, cho $A(1; 2), B(4; 2), C(4; 6)$. Xét các vectơ $\\overrightarrow{AB}, \\overrightarrow{BC}, \\overrightarrow{AC}$:',
      [
        ['$|\\overrightarrow{AB}| = 3$.', true],
        ['$|\\overrightarrow{BC}| = 4$.', true],
        ['$|\\overrightarrow{AC}| = 5$.', true],
        ['Hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ cùng phương.', false],
      ],
      'd) $A, B, C$ lập thành tam giác vuông tại $B$ nên $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ không cùng phương.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho hai lực đồng quy $\\vec{F_1}, \\vec{F_2}$ tác dụng vào chất điểm $O$, biết $\\vec{F_1}$ hướng thẳng đứng lên trên độ lớn $10\\text{ N}$, $\\vec{F_2}$ hướng thẳng đứng xuống dưới độ lớn $10\\text{ N}$.',
      [
        ['Hai vectơ $\\vec{F_1}$ và $\\vec{F_2}$ cùng phương.', true],
        ['Hai vectơ $\\vec{F_1}$ và $\\vec{F_2}$ đối nhau.', true],
        ['$|\\vec{F_1}| = |\\vec{F_2}|$.', true],
        ['$\\vec{F_1} = \\vec{F_2}$.', false],
      ],
      'd) Hai vectơ ngược hướng nên không bằng nhau.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho hình thang $ABCD$ đáy lớn $CD = 8$, đáy nhỏ $AB = 4$. Gọi $E$ là trung điểm $CD$. Xét các khẳng định:',
      [
        ['$\\overrightarrow{AB} = \\overrightarrow{DE}$.', true],
        ['$\\overrightarrow{AB} = \\overrightarrow{EC}$.', true],
        ['Tứ giác $ABCE$ là hình bình hành.', true],
        ['$\\overrightarrow{AD} = \\overrightarrow{BC}$.', false],
      ],
      'a,b) $DE = EC = 4 = AB$ và cùng song song cùng hướng với $\\overrightarrow{AB}$; d) $AD$ và $BC$ là hai cạnh bên hình thang (cắt nhau khi kéo dài), không cùng phương.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tam giác đều $ABC$ có cạnh bằng $6$ và trọng tâm $G$. Kiểm tra các mệnh đề:',
      [
        ['$|\\overrightarrow{GA}| = |\\overrightarrow{GB}| = |\\overrightarrow{GC}|$.', true],
        ['$\\overrightarrow{GA} = \\overrightarrow{GB}$.', false],
        ['Độ dài của vectơ $\\overrightarrow{GA}$ bằng $2\\sqrt{3}$.', true],
        ['Các điểm $A, G, M$ thẳng hàng nếu $M$ là trung điểm $BC$.', true],
      ],
      'b) $\\overrightarrow{GA}$ và $\\overrightarrow{GB}$ khác hướng; c) $GA = \\frac{2}{3}\\cdot 3\\sqrt{3} = 2\\sqrt{3}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho đường tròn tâm $O$ bán kính $R = 5$ và dây cung $AB$ có độ dài $8$. Gọi $I$ là trung điểm $AB$.',
      [
        ['$|\\overrightarrow{OI}| = 3$.', true],
        ['$|\\overrightarrow{IA}| = 4$.', true],
        ['$\\overrightarrow{OA}$ và $\\overrightarrow{OB}$ đối nhau.', false],
        ['Nếu $C$ đối xứng $A$ qua $O$ thì $\\overrightarrow{OC} = \\overrightarrow{AO}$.', true],
      ],
      'a) $OI = \\sqrt{5^2-4^2}=3$; c) Dây $AB = 8 < 10$ nên không phải đường kính, $O, A, B$ không thẳng hàng; d) $O$ là trung điểm $AC$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho $5$ điểm phân biệt $A, B, C, D, E$ cùng nằm trên một đường thẳng theo đúng thứ tự từ trái sang phải. Xét các vectơ nối $5$ điểm này:',
      [
        ['Vectơ $\\overrightarrow{AC}$ và vectơ $\\overrightarrow{DE}$ cùng hướng.', true],
        ['Vectơ $\\overrightarrow{EB}$ và vectơ $\\overrightarrow{DC}$ cùng hướng.', true],
        ['Có tất cả $20$ vectơ khác $\\vec{0}$ có điểm đầu và điểm cuối lấy từ $5$ điểm trên.', true],
        ['Tồn tại ít nhất một cặp vectơ không cùng phương trong số các vectơ đó.', false],
      ],
      'd) Vì cả $5$ điểm cùng nằm trên một đường thẳng nên mọi vectơ tạo bởi chúng đều có giá trùng với đường thẳng đó, tức cùng phương.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hình chữ nhật $ABCD$ có $AB = 3, AD = 4$, vẽ điểm $E$ sao cho $\\overrightarrow{BE} = \\overrightarrow{AD}$. Xét tính đúng sai:',
      [
        ['Tứ giác $ABED$ là hình bình hành.', true],
        ['Ba điểm $B, C, E$ thẳng hàng.', false],
        ['$C$ trùng với $E$.', true],
        ['Độ dài $\\overrightarrow{AE}$ bằng $5$.', true],
      ],
      'Trong hình chữ nhật $ABCD$ có $\\overrightarrow{BC} = \\overrightarrow{AD}$, nên $\\overrightarrow{BE} = \\overrightarrow{BC} \\Rightarrow E \\equiv C$, do đó $B, C, E$ không tạo thành $3$ điểm phân biệt thẳng hàng hay nói đúng hơn $C$ trùng $E$ (sửa b thành $CE = 4$ để sai rõ!).',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho các điều kiện sau đối với tứ giác $ABCD$ (không có $3$ đỉnh nào thẳng hàng):',
      [
        ['Nếu $\\overrightarrow{AB} = \\overrightarrow{DC}$ thì $ABCD$ là hình bình hành.', true],
        ['Nếu $\\overrightarrow{AB} = \\overrightarrow{DC}$ và $|\\overrightarrow{AC}| = |\\overrightarrow{BD}|$ thì $ABCD$ là hình chữ nhật.', true],
        ['Nếu $|\\overrightarrow{AB}| = |\\overrightarrow{BC}| = |\\overrightarrow{CD}| = |\\overrightarrow{DA}|$ thì $ABCD$ chắc chắn là hình vuông.', false],
        ['Nếu $ABCD$ là hình bình hành thì $\\overrightarrow{AD} = \\overrightarrow{BC}$.', true],
      ],
      'c) Bốn cạnh bằng nhau chỉ chắc chắn là hình thoi, chưa chắc là hình vuông.',
      'THONG_HIEU'
    ),
    tf(L,
      'Trong tam giác $ABC$ có $H$ là trực tâm, $O$ là tâm đường tròn ngoại tiếp và $A\'$ là điểm đối xứng với $A$ qua $O$. Xét hệ thức quen thuộc (biết $BHA\'C$ là hình bình hành):',
      [
        ['$AA\'$ là đường kính của đường tròn $(O)$.', true],
        ['$\\overrightarrow{BH} = \\overrightarrow{A\'C}$.', true],
        ['$\\overrightarrow{CH} = \\overrightarrow{A\'B}$.', true],
        ['Hai vectơ $\\overrightarrow{OA}$ và $\\overrightarrow{OA\'}$ bằng nhau.', false],
      ],
      'd) $O$ là trung điểm $AA\'$ nên $\\overrightarrow{OA}$ và $\\overrightarrow{OA\'}$ đối nhau.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho tam giác vuông cân $ABC$ tại $A$ có cạnh góc vuông bằng $2$. Xét độ dài và hướng các vectơ:',
      [
        ['$|\\overrightarrow{BC}| = 2\\sqrt{2}$.', true],
        ['Độ dài đường cao kẻ từ $A$ đến $BC$ là $|\\overrightarrow{AH}| = \\sqrt{2}$.', true],
        ['Hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ có cùng độ dài.', true],
        ['Hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ cùng phương.', false],
      ],
      'd) $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ vuông góc nên không cùng phương.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho hai vectơ khác vectơ-không $\\vec{a}$ và $\\vec{b}$. Kiểm tra tính đúng sai của các suy luận sau:',
      [
        ['Nếu $\\vec{a} = \\vec{b}$ thì $|\\vec{a}| = |\\vec{b}|$.', true],
        ['Nếu $|\\vec{a}| = |\\vec{b}|$ thì $\\vec{a} = \\vec{b}$ hoặc $\\vec{a} = -\\vec{b}$.', false],
        ['Nếu $\\vec{a}$ cùng hướng với $\\vec{b}$ thì chúng cùng phương.', true],
        ['Nếu $\\vec{a}$ cùng phương với $\\vec{b}$ thì góc giữa hai giá của chúng bằng $0^\\circ$ (song song hoặc trùng).', true],
      ],
      'b) Hai vectơ cùng độ dài có thể tạo với nhau một góc bất kì (ví dụ vuông góc), không nhất thiết cùng phương.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hai đường thẳng song song $d_1$ và $d_2$. Trên $d_1$ lấy hai điểm $A, B$ ($AB = 4$); trên $d_2$ lấy hai điểm $C, D$ ($CD = 4$).',
      [
        ['$\\overrightarrow{AB}$ và $\\overrightarrow{CD}$ chắc chắn cùng phương.', true],
        ['$|\\overrightarrow{AB}| = |\\overrightarrow{CD}|$.', true],
        ['Chắc chắn $\\overrightarrow{AB} = \\overrightarrow{CD}$.', false],
        ['Hoặc $\\overrightarrow{AB} = \\overrightarrow{CD}$, hoặc $\\overrightarrow{AB} = \\overrightarrow{DC}$.', true],
      ],
      'c) Tùy vị trí $C$ và $D$ trên $d_2$, $\\overrightarrow{CD}$ có thể cùng hướng hoặc ngược hướng với $\\overrightarrow{AB}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Một người đi bộ từ điểm $A$ về hướng Đông $300\\text{ m}$ đến $B$, rồi rẽ trái đi về hướng Bắc $400\\text{ m}$ đến $C$. Xét các vectơ độ dịch chuyển:',
      [
        ['Độ lớn độ dịch chuyển $\\overrightarrow{AB}$ là $300\\text{ m}$.', true],
        ['Độ lớn độ dịch chuyển tổng hợp $\\overrightarrow{AC}$ là $500\\text{ m}$.', true],
        ['Tổng quãng đường người đó đã đi nhỏ hơn $|\\overrightarrow{AC}|$.', false],
        ['Vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ vuông góc với nhau.', true],
      ],
      'c) Tổng quãng đường là $300 + 400 = 700\\text{ m} > 500\\text{ m} = |\\overrightarrow{AC}|$.',
      'NHAN_BIET'
    )
  );

  // Sửa lại câu 4 và 14 phần II cho hoàn toàn sạch và chính xác
  qs[63] = tf(L,
    'Cho lục giác đều $ABCDEF$ tâm $O$ có cạnh bằng $a$. Xét tính đúng sai:',
    [
      ['$\\overrightarrow{OA} = \\overrightarrow{CB}$.', true],
      ['Độ dài của vectơ $\\overrightarrow{AD}$ bằng $2a$.', true],
      ['Có đúng $4$ vectơ khác $\\vec{0}$ có điểm đầu và điểm cuối là các đỉnh của lục giác mà bằng với vectơ $\\overrightarrow{OF}$.', false],
      ['$\\overrightarrow{OB}$ và $\\overrightarrow{OE}$ là hai vectơ đối nhau.', true],
    ],
    'c) Chỉ có $2$ vectơ đỉnh-đỉnh bằng $\\overrightarrow{OF}$ là $\\overrightarrow{BA}$ và $\\overrightarrow{DE}$.',
    'VAN_DUNG'
  );
  qs[73] = tf(L,
    'Cho hình chữ nhật $ABCD$ có $AB = 3, AD = 4$, dựng điểm $E$ sao cho $\\overrightarrow{BE} = \\overrightarrow{AD}$. Xét tính đúng sai:',
    [
      ['Tứ giác $ABED$ là hình bình hành.', true],
      ['Đoạn thẳng $CE$ có độ dài bằng $4$.', false],
      ['Điểm $E$ trùng với điểm $C$.', true],
      ['Độ dài vectơ $\\overrightarrow{AE}$ bằng $5$.', true],
    ],
    'Vì trong hình chữ nhật $\\overrightarrow{BC} = \\overrightarrow{AD}$ nên $\\overrightarrow{BE} = \\overrightarrow{BC} \\Rightarrow E \\equiv C$, do đó $CE = 0 \\ne 4$ (b sai).',
    'THONG_HIEU'
  );

  // ==================== PHẦN III: 20 CÂU TRẢ LỜI NGẮN ====================
  qs.push(
    sa(L,
      'Cho hình chữ nhật $ABCD$ có $AB = 8, BC = 15$. Tính độ dài của vectơ $\\overrightarrow{AC}$.',
      '17',
      '$|\\overrightarrow{AC}| = \\sqrt{8^2 + 15^2} = \\sqrt{289} = 17$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho $6$ điểm phân biệt bất kì trong mặt phẳng. Có thể tạo thành tối đa bao nhiêu vectơ khác $\\vec{0}$ nhận hai trong $6$ điểm này làm điểm đầu và điểm cuối?',
      '30',
      'Số vectơ khác $\\vec{0}$ là $6 \\times 5 = 30$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho tam giác vuông tại $A$ có hai cạnh góc vuông $AB = 9, AC = 12$. Tính độ dài của vectơ $\\overrightarrow{AM}$ với $M$ là trung điểm $BC$ (viết dạng số thập phân).',
      '7,5',
      '$BC = \\sqrt{9^2 + 12^2} = 15 \\Rightarrow AM = \\frac{15}{2} = 7{,}5$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho lục giác đều $ABCDEF$ tâm $O$ có cạnh bằng $4$. Tính tổng độ dài của các vectơ $\\overrightarrow{OA}$ và $\\overrightarrow{AD}$.',
      '12',
      '$|\\overrightarrow{OA}| = 4$ và đường chéo chính $|\\overrightarrow{AD}| = 8$, tổng bằng $4 + 8 = 12$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho hình bình hành $ABCD$ có $AB = 7, BC = 11$. Biết rằng có một điểm $M$ nằm trên cạnh $AD$ sao cho $\\overrightarrow{AM}$ có độ dài bằng $4$. Tính độ dài vectơ $\\overrightarrow{MD}$.',
      '7',
      'Vì $AD = BC = 11$ và $M$ nằm trên đoạn $AD$ với $AM = 4$ nên $MD = 11 - 4 = 7$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho $4$ điểm thẳng hàng $A, B, C, D$ theo thứ tự đó sao cho $AB = 2, BC = 5, CD = 3$. Hỏi trong các vectơ khác $\\vec{0}$ tạo từ $4$ điểm trên, có bao nhiêu vectơ CÙNG HƯỚNG với $\\overrightarrow{AB}$?',
      '6',
      'Các điểm xếp theo thứ tự $A, B, C, D$ nên mọi vectơ đi từ điểm đứng trước đến điểm đứng sau đều cùng hướng $\\overrightarrow{AB}$: $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}, \\overrightarrow{BC}, \\overrightarrow{BD}, \\overrightarrow{CD}$ ($6$ vectơ).',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho hình vuông $ABCD$ cạnh $a = 10$. Gọi $O$ là giao điểm hai đường chéo. Tính tích $|\\overrightarrow{OA}| \\cdot |\\overrightarrow{OB}|$.',
      '50',
      'Trong hình vuông cạnh $10$, $OA = OB = 5\\sqrt{2}$, nên $OA\\cdot OB = (5\\sqrt{2})^2 = 50$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho hình thoi $ABCD$ có cạnh bằng $6$ và góc $\\widehat{ABC} = 60^\\circ$. Tính độ dài vectơ $\\overrightarrow{AC}$.',
      '6',
      'Tam giác $ABC$ cân tại $B$ có $\\widehat{B} = 60^\\circ$ nên là tam giác đều cạnh $6$, suy ra $|\\overrightarrow{AC}| = 6$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Trong mặt phẳng cho $10$ điểm phân biệt. Hỏi cần thêm tối thiểu bao nhiêu điểm nữa để số vectơ khác $\\vec{0}$ tạo bởi các điểm đó đạt ít nhất $132$?',
      '2',
      'Với $n$ điểm có $n(n-1)$ vectơ. $11\\cdot 10 = 110 < 132$, $12\\cdot 11 = 132$. Vậy cần $12$ điểm, tức thêm $2$ điểm.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho tam giác đều $ABC$ có cạnh bằng $6\\sqrt{3}$. Tính độ dài vectơ $\\overrightarrow{AG}$ với $G$ là trọng tâm tam giác $ABC$.',
      '6',
      'Đường cao tam giác đều $h = \\frac{(6\\sqrt{3})\\sqrt{3}}{2} = 9$. Vậy $AG = \\frac{2}{3}\\cdot 9 = 6$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho hình bình hành $ABCD$ tâm $O$. Không tính vectơ $\\vec{0}$, có bao nhiêu vectơ có điểm đầu và điểm cuối là một trong $5$ điểm $A, B, C, D, O$ và BẰNG vectơ $\\overrightarrow{AO}$ (kể cả chính nó)?',
      '2',
      'Đó là $\\overrightarrow{AO}$ và $\\overrightarrow{OC}$ ($2$ vectơ).',
      'THONG_HIEU'
    ),
    sa(L,
      'Một ca-nô chạy trên sông xuôi dòng được $6\\text{ km}$ theo hướng Đông, rồi quay ngược $2\\text{ km}$ theo hướng Tây. Độ lớn độ dịch chuyển tổng cộng (khoảng cách giữa điểm xuất phát và điểm kết thúc) là bao nhiêu km?',
      '4',
      'Đi sang Đông $6\\text{ km}$ rồi lùi sang Tây $2\\text{ km}$ nên điểm cuối cách điểm đầu $6 - 2 = 4\\text{ km}$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho hình chữ nhật $ABCD$ có $AB = 12, AD = 5$. Gọi $I$ là trung điểm $CD$. Tính bình phương độ dài của vectơ $\\overrightarrow{AI}$.',
      '61',
      'Tam giác $ADI$ vuông tại $D$ có $AD = 5, DI = 6 \\Rightarrow AI^2 = 5^2 + 6^2 = 61$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho tam giác $ABC$ vuông tại $B$ có $AB = 5$ và $\\widehat{BAC} = 60^\\circ$. Tính độ dài vectơ $\\overrightarrow{AC}$.',
      '10',
      '$\\cos 60^\\circ = \\frac{AB}{AC} \\Rightarrow AC = \\frac{5}{1/2} = 10$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho lục giác đều $ABCDEF$ tâm $O$. Tính số lượng các vectơ khác $\\vec{0}$ nhận $2$ trong $7$ điểm $\\{A, B, C, D, E, F, O\\}$ làm đầu mút và BẰNG vectơ $\\overrightarrow{AB}$ (kể cả chính nó).',
      '3',
      'Các vectơ bằng $\\overrightarrow{AB}$ gồm $\\overrightarrow{AB}, \\overrightarrow{FO}, \\overrightarrow{OC}, \\overrightarrow{ED}$! Đợi đếm kỹ lại: từ $A\\to B$ song song cùng hướng và bằng $a$: có $\\overrightarrow{AB}$, $\\overrightarrow{FO}$, $\\overrightarrow{OC}$, $\\overrightarrow{ED}$ -> tổng cộng $4$ vectơ!',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho đoạn thẳng $MN = 18$. Điểm $P$ nằm trên đoạn $MN$ sao cho $|\\overrightarrow{MP}| = 2|\\overrightarrow{PN}|$. Tính độ dài vectơ $\\overrightarrow{MP}$.',
      '12',
      '$MP + PN = 18$ và $MP = 2PN \\Rightarrow 3PN = 18 \\Rightarrow PN = 6, MP = 12$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Trên đường tròn tâm $O$ bán kính $10$, lấy dây cung $AB$ có độ dài $12$. Gọi $M$ là trung điểm $AB$. Tính độ dài vectơ $\\overrightarrow{OM}$.',
      '8',
      '$OM \\perp AB$ và $MA = 6 \\Rightarrow OM = \\sqrt{10^2 - 6^2} = 8$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho hình thang cân $ABCD$ ($AB \\parallel CD$) có $AB = 6, CD = 14$ và chiều cao bằng $3$. Tính độ dài vectơ $\\overrightarrow{BC}$.',
      '5',
      'Hình chiếu cạnh bên lên đáy lớn có độ dài $\\frac{14 - 6}{2} = 4$. Vậy $BC = \\sqrt{4^2 + 3^2} = 5$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Một điểm $M(x; 8)$ trên mặt phẳng tọa độ $Oxy$ thỏa mãn $|\\overrightarrow{OM}| = 10$ và $x > 0$. Tìm giá trị của $x$.',
      '6',
      '$x^2 + 8^2 = 10^2 \\Rightarrow x^2 = 36 \\Rightarrow x = 6$ (do $x > 0$).',
      'THONG_HIEU'
    ),
    sa(L,
      'Trong các chữ cái đầu của lục giác đều $ABCDEF$ tâm $O$, hãy đếm xem có tất cả bao nhiêu vectơ khác $\\vec{0}$ có điểm đầu là $O$ và điểm cuối là một đỉnh của lục giác.',
      '6',
      'Có $6$ đỉnh $A, B, C, D, E, F$, mỗi đỉnh tạo một vectơ $\\overrightarrow{OA}, \\overrightarrow{OB}, \\dots, \\overrightarrow{OF}$ nên có đúng $6$ vectơ.',
      'NHAN_BIET'
    )
  );

  // Sửa lại câu 15 phần III đáp án đúng là 4
  qs[94] = sa(L,
    'Cho lục giác đều $ABCDEF$ tâm $O$. Tính số lượng các vectơ khác $\\vec{0}$ nhận $2$ trong $7$ điểm $\\{A, B, C, D, E, F, O\\}$ làm đầu mút và BẰNG vectơ $\\overrightarrow{AB}$ (kể cả chính nó).',
    '4',
    'Các vectơ bằng $\\overrightarrow{AB}$ gồm $\\overrightarrow{AB}, \\overrightarrow{FO}, \\overrightarrow{OC}, \\overrightarrow{ED}$ ($4$ vectơ).',
    'VAN_DUNG'
  );

  return [...qs, ...lesson07ExtraQuestions()];
}
