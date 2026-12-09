import { GeneratedQuestion, mcq, tf, sa } from './helpers';
import { lesson09ExtraQuestions } from './extra/lesson09Extra';

export function lesson09Questions(): GeneratedQuestion[] {
  const L = 9;
  const qs: GeneratedQuestion[] = [];

  // ==================== PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN ====================
  qs.push(
    mcq(L, 0,
      'Cho số thực $k \\ne 0$ và vectơ $\\vec{a} \\ne \\vec{0}$. Khi nào thì vectơ $k\\vec{a}$ NGƯỢC HƯỚNG với vectơ $\\vec{a}$?',
      'Khi $k < 0$',
      ['Khi $k > 0$', 'Khi $k = 1$', 'Khi $|k| > 1$'],
      'Theo định nghĩa tích một số với vectơ, $k\\vec{a}$ ngược hướng $\\vec{a}$ khi $k < 0$ và cùng hướng khi $k > 0$.',
      'NHAN_BIET'
    ),
    mcq(L, 1,
      'Độ dài của vectơ $-3\\vec{a}$ tính theo độ dài của vectơ $\\vec{a}$ là:',
      '$3|\\vec{a}|$',
      ['$-3|\\vec{a}|$', '$\\frac{1}{3}|\\vec{a}|$', '$9|\\vec{a}|$'],
      'Ta có $|k\\vec{a}| = |k|\\cdot|\\vec{a}|$, nên $|-3\\vec{a}| = |-3|\\cdot|\\vec{a}| = 3|\\vec{a}|$.',
      'NHAN_BIET'
    ),
    mcq(L, 2,
      'Kết quả của phép nhân $k\\vec{a}$ bằng $\\vec{0}$ khi và chỉ khi:',
      '$k = 0$ hoặc $\\vec{a} = \\vec{0}$',
      ['Chỉ khi $k = 0$ và $\\vec{a} = \\vec{0}$', 'Khi $k = 1$', 'Khi $k < 0$'],
      'Tích $k\\vec{a} = \\vec{0} \\Leftrightarrow k = 0$ hoặc $\\vec{a} = \\vec{0}$.',
      'NHAN_BIET'
    ),
    mcq(L, 3,
      'Nếu $M$ là trung điểm đoạn thẳng $AB$, đẳng thức nào biểu diễn đúng $\\overrightarrow{AM}$ theo $\\overrightarrow{AB}$?',
      '$\\overrightarrow{AM} = \\frac{1}{2}\\overrightarrow{AB}$',
      ['$\\overrightarrow{AM} = 2\\overrightarrow{AB}$', '$\\overrightarrow{AM} = -\\frac{1}{2}\\overrightarrow{AB}$', '$\\overrightarrow{AM} = \\overrightarrow{AB}$'],
      'Do $M$ nằm giữa $A, B$ và $AM = \\frac{1}{2}AB$ nên $\\overrightarrow{AM} = \\frac{1}{2}\\overrightarrow{AB}$.',
      'NHAN_BIET'
    ),
    mcq(L, 4,
      'Cho đoạn thẳng $AB$ và điểm $I$ là trung điểm. Với điểm $O$ bất kì, hệ thức trung điểm là:',
      '$\\overrightarrow{OA} + \\overrightarrow{OB} = 2\\overrightarrow{OI}$',
      [
        '$\\overrightarrow{OA} + \\overrightarrow{OB} = \\overrightarrow{OI}$',
        '$\\overrightarrow{OA} - \\overrightarrow{OB} = 2\\overrightarrow{OI}$',
        '$\\overrightarrow{OA} + \\overrightarrow{OB} = \\frac{1}{2}\\overrightarrow{OI}$',
      ],
      'Tính chất trung điểm: $\\overrightarrow{OA} + \\overrightarrow{OB} = 2\\overrightarrow{OI}$ với mọi $O$.',
      'NHAN_BIET'
    ),
    mcq(L, 5,
      'Cho tam giác $ABC$ có $G$ là trọng tâm và $O$ là điểm tùy ý trong mặt phẳng. Đẳng thức trọng tâm nào đúng?',
      '$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 3\\overrightarrow{OG}$',
      [
        '$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{OG}$',
        '$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 2\\overrightarrow{OG}$',
        '$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = 3\\overrightarrow{OG}$',
      ],
      'Tính chất trọng tâm: $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 3\\overrightarrow{OG}$.',
      'NHAN_BIET'
    ),
    mcq(L, 6,
      'Gọi $AM$ là đường trung tuyến của tam giác $ABC$ và $G$ là trọng tâm. Khẳng định nào dưới đây ĐÚNG?',
      '$\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AM}$',
      ['$\\overrightarrow{AG} = \\frac{1}{3}\\overrightarrow{AM}$', '$\\overrightarrow{AG} = -\\frac{2}{3}\\overrightarrow{AM}$', '$\\overrightarrow{AM} = \\frac{2}{3}\\overrightarrow{AG}$'],
      'Trọng tâm $G$ nằm trên đoạn $AM$ với $AG = \\frac{2}{3}AM$, cùng hướng từ $A$ tới $M$.',
      'NHAN_BIET'
    ),
    mcq(L, 7,
      'Điều kiện cần và đủ để hai vectơ $\\vec{a}$ và $\\vec{b}$ (với $\\vec{b} \\ne \\vec{0}$) CÙNG PHƯƠNG là:',
      'Tồn tại một số thực $k$ sao cho $\\vec{a} = k\\vec{b}$',
      [
        'Tồn tại số $k > 0$ sao cho $\\vec{a} = k\\vec{b}$',
        '$|\\vec{a}| = |\\vec{b}|$',
        '$\\vec{a} + \\vec{b} = \\vec{0}$',
      ],
      'Hai vectơ $\\vec{a}$ và $\\vec{b} \\ne \\vec{0}$ cùng phương $\\Leftrightarrow \\exists k \\in \\mathbb{R}: \\vec{a} = k\\vec{b}$.',
      'NHAN_BIET'
    ),
    mcq(L, 8,
      'Rút gọn biểu thức vectơ $\\vec{u} = 3(\\vec{a} - 2\\vec{b}) - 2(2\\vec{a} - 3\\vec{b})$.',
      '$-\\vec{a}$',
      ['$\\vec{a}$', '$-\\vec{a} - 12\\vec{b}$', '$7\\vec{a}$'],
      '$\\vec{u} = 3\\vec{a} - 6\\vec{b} - 4\\vec{a} + 6\\vec{b} = -\\vec{a}$.',
      'THONG_HIEU'
    ),
    mcq(L, 9,
      'Cho điểm $M$ nằm trên đoạn thẳng $AB$ sao cho $MA = 2MB$. Hệ thức vectơ nào sau đây ĐÚNG?',
      '$\\overrightarrow{MA} = -2\\overrightarrow{MB}$',
      ['$\\overrightarrow{MA} = 2\\overrightarrow{MB}$', '$\\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB}$', '$\\overrightarrow{MB} = 2\\overrightarrow{MA}$'],
      'Vì $M$ nằm giữa $A$ và $B$ nên $\\overrightarrow{MA}$ và $\\overrightarrow{MB}$ ngược hướng, kết hợp $MA = 2MB$ suy ra $\\overrightarrow{MA} = -2\\overrightarrow{MB}$.',
      'THONG_HIEU'
    ),
    mcq(L, 10,
      'Cho tam giác $ABC$, đặt $\\vec{u} = \\overrightarrow{AB}, \\vec{v} = \\overrightarrow{AC}$ và gọi $M$ là trung điểm $BC$. Biểu diễn $\\overrightarrow{AM}$ theo $\\vec{u}, \\vec{v}$ là:',
      '$\\frac{1}{2}\\vec{u} + \\frac{1}{2}\\vec{v}$',
      ['$\\vec{u} + \\vec{v}$', '$\\frac{1}{2}\\vec{u} - \\frac{1}{2}\\vec{v}$', '$\\frac{1}{3}\\vec{u} + \\frac{1}{3}\\vec{v}$'],
      'Theo quy tắc trung điểm: $\\overrightarrow{AM} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC}) = \\frac{1}{2}\\vec{u} + \\frac{1}{2}\\vec{v}$.',
      'THONG_HIEU'
    ),
    mcq(L, 11,
      'Cho tam giác $ABC$ có $G$ là trọng tâm. Biểu diễn vectơ $\\overrightarrow{AG}$ theo hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ là:',
      '$\\frac{1}{3}(\\overrightarrow{AB} + \\overrightarrow{AC})$',
      [
        '$\\frac{2}{3}(\\overrightarrow{AB} + \\overrightarrow{AC})$',
        '$\\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC})$',
        '$\\frac{1}{3}(\\overrightarrow{AB} - \\overrightarrow{AC})$',
      ],
      '$\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AM} = \\frac{2}{3}\\cdot \\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{AC}) = \\frac{1}{3}(\\overrightarrow{AB}+\\overrightarrow{AC})$.',
      'THONG_HIEU'
    ),
    mcq(L, 12,
      'Ba điểm phân biệt $A, B, C$ thẳng hàng khi và chỉ khi tồn tại số thực $k \\ne 0$ sao cho:',
      '$\\overrightarrow{AB} = k\\overrightarrow{AC}$',
      ['$|\\overrightarrow{AB}| = |k|\\cdot |\\overrightarrow{AC}|$', '$\\overrightarrow{AB} + \\overrightarrow{AC} = \\vec{0}$', '$\\overrightarrow{OA} + \\overrightarrow{OB} = k\\overrightarrow{OC}$'],
      'Ba điểm $A, B, C$ thẳng hàng tương đương hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ cùng phương, tức $\\overrightarrow{AB} = k\\overrightarrow{AC}$.',
      'NHAN_BIET'
    ),
    mcq(L, 13,
      'Cho hai vectơ $\\vec{a} = 2\\vec{i} - 3\\vec{j}$ và $\\vec{b} = -4\\vec{i} + 6\\vec{j}$ (với $\\vec{i}, \\vec{j}$ không cùng phương). Mối quan hệ giữa $\\vec{a}$ và $\\vec{b}$ là:',
      '$\\vec{b} = -2\\vec{a}$ (hai vectơ ngược hướng)',
      ['$\\vec{b} = 2\\vec{a}$ (cùng hướng)', 'Hai vectơ không cùng phương', '$\\vec{a} + \\vec{b} = \\vec{0}$'],
      '$-4\\vec{i} + 6\\vec{j} = -2(2\\vec{i} - 3\\vec{j}) = -2\\vec{a}$. Vì $-2 < 0$ nên hai vectơ ngược hướng.',
      'THONG_HIEU'
    ),
    mcq(L, 14,
      'Cho hình bình hành $ABCD$ tâm $O$. Hãy tìm số thực $k$ sao cho $\\overrightarrow{AC} = k\\overrightarrow{OC}$.',
      '$k = 2$',
      ['$k = -2$', '$k = \\frac{1}{2}$', '$k = -\\frac{1}{2}$'],
      'Ta có $\\overrightarrow{AC} = 2\\overrightarrow{AO} = 2\\overrightarrow{OC}$ (cùng hướng từ $A$ đến $C$, dài gấp đôi $OC$).',
      'NHAN_BIET'
    ),
    mcq(L, 15,
      'Tìm điểm $K$ thỏa mãn $2\\overrightarrow{KA} + 3\\overrightarrow{KB} = \\vec{0}$. Khi đó $\\overrightarrow{AK}$ bằng:',
      '$\\frac{3}{5}\\overrightarrow{AB}$',
      ['$\\frac{2}{5}\\overrightarrow{AB}$', '$\\frac{3}{2}\\overrightarrow{AB}$', '$-\\frac{3}{5}\\overrightarrow{AB}$'],
      '$2\\overrightarrow{KA} + 3(\\overrightarrow{KA} + \\overrightarrow{AB}) = \\vec{0} \\Rightarrow 5\\overrightarrow{KA} = -3\\overrightarrow{AB} \\Rightarrow \\overrightarrow{AK} = \\frac{3}{5}\\overrightarrow{AB}$.',
      'VAN_DUNG'
    ),
    mcq(L, 16,
      'Cho hai vectơ không cùng phương $\\vec{a}$ và $\\vec{b}$. Mọi vectơ $\\vec{x}$ trong mặt phẳng đều được biểu diễn dưới dạng $\\vec{x} = m\\vec{a} + n\\vec{b}$ với cặp số $(m; n)$ như thế nào?',
      'Duy nhất một cặp số thực $(m; n)$',
      ['Vô số cặp số $(m; n)$', 'Ít nhất hai cặp đối nhau', 'Chỉ tồn tại khi $m = n$'],
      'Định lí phân tích một vectơ theo hai vectơ không cùng phương: biểu diễn $\\vec{x} = m\\vec{a} + n\\vec{b}$ tồn tại và duy nhất.',
      'NHAN_BIET'
    ),
    mcq(L, 17,
      'Tìm hai số $x, y$ sao cho $(x - 1)\\vec{a} + (y + 2)\\vec{b} = \\vec{0}$, biết $\\vec{a}, \\vec{b}$ không cùng phương.',
      '$x = 1$ và $y = -2$',
      ['$x = -1$ và $y = 2$', '$x = 1$ và $y = 2$', '$x = 0$ và $y = 0$'],
      'Do $\\vec{a}, \\vec{b}$ không cùng phương và $\\vec{0} = 0\\vec{a} + 0\\vec{b}$, tính duy nhất suy ra $x-1=0$ và $y+2=0$.',
      'THONG_HIEU'
    ),
    mcq(L, 18,
      'Cho tam giác $ABC$ và điểm $D$ trên cạnh $BC$ sao cho $BD = 2DC$. Biểu diễn $\\overrightarrow{AD}$ theo $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ là:',
      '$\\frac{1}{3}\\overrightarrow{AB} + \\frac{2}{3}\\overrightarrow{AC}$',
      [
        '$\\frac{2}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC}$',
        '$\\frac{1}{2}\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AC}$',
        '$\\frac{2}{3}\\overrightarrow{AB} - \\frac{1}{3}\\overrightarrow{AC}$',
      ],
      '$\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{BD} = \\overrightarrow{AB} + \\frac{2}{3}(\\overrightarrow{AC} - \\overrightarrow{AB}) = \\frac{1}{3}\\overrightarrow{AB} + \\frac{2}{3}\\overrightarrow{AC}$.',
      'VAN_DUNG'
    ),
    mcq(L, 19,
      'Cho hình thang $ABCD$ có hai đáy $AB \\parallel CD$ và $CD = 3AB$. Đẳng thức đúng giữa $\\overrightarrow{CD}$ và $\\overrightarrow{AB}$ là:',
      '$\\overrightarrow{CD} = -3\\overrightarrow{AB}$',
      ['$\\overrightarrow{CD} = 3\\overrightarrow{AB}$', '$\\overrightarrow{AB} = 3\\overrightarrow{CD}$', '$\\overrightarrow{CD} = -\\frac{1}{3}\\overrightarrow{AB}$'],
      'Trong hình thang lồi $ABCD$, $\\overrightarrow{CD}$ và $\\overrightarrow{AB}$ ngược hướng và $CD = 3AB$, nên $\\overrightarrow{CD} = -3\\overrightarrow{AB}$.',
      'THONG_HIEU'
    ),
    mcq(L, 20,
      'Nếu một vectơ có độ dài $|\\vec{u}| = 5$, thì vectơ cùng hướng với $\\vec{u}$ và có độ dài bằng $1$ (vectơ đơn vị cùng hướng) được biểu diễn là:',
      '$\\frac{1}{5}\\vec{u}$',
      ['$5\\vec{u}$', '$-\\frac{1}{5}\\vec{u}$', '$\\frac{1}{25}\\vec{u}$'],
      'Chia $\\vec{u}$ cho độ dài của chính nó: $|\\frac{1}{5}\\vec{u}| = \\frac{1}{5}|\\vec{u}| = 1$, cùng hướng với $\\vec{u}$.',
      'THONG_HIEU'
    ),
    mcq(L, 21,
      'Cho tam giác $ABC$ có $G$ là trọng tâm và $M$ là trung điểm $BC$. Khẳng định nào sau đây SAI?',
      '$\\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{GM}$',
      [
        '$\\overrightarrow{GB} + \\overrightarrow{GC} = 2\\overrightarrow{GM}$',
        '$\\overrightarrow{GA} = -2\\overrightarrow{GM}$',
        '$\\overrightarrow{AM} = 3\\overrightarrow{GM}$',
      ],
      'Vì $M$ là trung điểm $BC$ nên $\\overrightarrow{GB} + \\overrightarrow{GC} = 2\\overrightarrow{GM}$, không phải $\\overrightarrow{GM}$.',
      'THONG_HIEU'
    ),
    mcq(L, 22,
      'Cho biết $m(\\vec{a} + \\vec{b}) = 2\\vec{a} + (n - 1)\\vec{b}$ với $\\vec{a}, \\vec{b}$ không cùng phương. Tổng $m + n$ bằng:',
      '$5$',
      ['$3$', '$4$', '$2$'],
      'Đồng nhất hệ số: $m = 2$ và $n - 1 = m = 2 \\Rightarrow n = 3$. Vậy $m + n = 5$.',
      'THONG_HIEU'
    ),
    mcq(L, 23,
      'Cho hình bình hành $ABCD$, gọi $M$ là trung điểm của cạnh $BC$. Phân tích vectơ $\\overrightarrow{AM}$ theo hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AD}$ là:',
      '$\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}$',
      [
        '$\\frac{1}{2}\\overrightarrow{AB} + \\overrightarrow{AD}$',
        '$\\overrightarrow{AB} - \\frac{1}{2}\\overrightarrow{AD}$',
        '$\\frac{1}{2}\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}$',
      ],
      '$\\overrightarrow{AM} = \\overrightarrow{AB} + \\overrightarrow{BM} = \\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{BC} = \\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}$.',
      'THONG_HIEU'
    ),
    mcq(L, 24,
      'Với ba điểm $A, B, C$ bất kì, điểm $M$ thỏa mãn $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = \\overrightarrow{BC}$? Tìm vị trí $M$: chuyển sang $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = \\vec{0}$? Không, giải thử: $3\\overrightarrow{MG} = \\overrightarrow{BC}$, đổi vế phải thành $3\\overrightarrow{BC}$? Không, đề hay hơn: Cho $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MO}$, khi đó $O$ là điểm gì của tam giác $ABC$?',
      'Trọng tâm của tam giác $ABC$',
      ['Trực tâm của tam giác $ABC$', 'Tâm ngoại tiếp tam giác $ABC$', 'Trung điểm cạnh $BC$'],
      'Vì với mọi $M$, $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$ nên $3\\overrightarrow{MO} = 3\\overrightarrow{MG} \\Leftrightarrow O \\equiv G$.',
      'THONG_HIEU'
    ),
    mcq(L, 25,
      'Cho tam giác $ABC$ có độ dài đường cao $AH = 6$ ($H \\in BC$), biết $G$ là trọng tâm tam giác. Tính độ dài đoạn hình chiếu? Không, tính độ dài vectơ $3\\overrightarrow{GA} + 3\\overrightarrow{GB}$ theo $\\overrightarrow{GC}$: giá trị của $|\\overrightarrow{GA} + \\overrightarrow{GB}|$ bằng bao nhiêu lần $|\\overrightarrow{GC}|$?',
      '$1$ lần',
      ['$2$ lần', '$\\frac{1}{2}$ lần', '$3$ lần'],
      'Do $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0} \\Rightarrow \\overrightarrow{GA} + \\overrightarrow{GB} = -\\overrightarrow{GC}$, nên độ dài bằng nhau (tỉ số $1$).',
      'THONG_HIEU'
    ),
    mcq(L, 26,
      'Tìm $m$ để hai vectơ $\\vec{u} = (2m - 1)\\vec{a} + 3\\vec{b}$ và $\\vec{v} = \\vec{a} + \\vec{b}$ cùng phương (biết $\\vec{a}, \\vec{b}$ không cùng phương).',
      '$m = 2$',
      ['$m = 1$', '$m = -1$', '$m = \\frac{1}{2}$'],
      '$\\vec{u} = k\\vec{v} \\Rightarrow 2m - 1 = k$ và $3 = k \\Rightarrow 2m - 1 = 3 \\Rightarrow m = 2$.',
      'VAN_DUNG'
    ),
    mcq(L, 27,
      'Cho hai lực cùng phương $\\vec{F_1}$ và $\\vec{F_2}$ thỏa mãn $\\vec{F_2} = -2\\vec{F_1}$. Nếu lực $\\vec{F_1}$ hướng sang phải với độ lớn $15\\text{ N}$, thì lực $\\vec{F_2}$ có đặc điểm gì?',
      'Hướng sang trái với độ lớn $30\\text{ N}$',
      [
        'Hướng sang phải với độ lớn $30\\text{ N}$',
        'Hướng sang trái với độ lớn $7{,}5\\text{ N}$',
        'Hướng sang trái với độ lớn $-30\\text{ N}$',
      ],
      'Hệ số $-2 < 0$ nên ngược hướng (sang trái) và độ lớn $|-2|\\cdot 15 = 30\\text{ N}$.',
      'NHAN_BIET'
    ),
    mcq(L, 28,
      'Tính giá trị biểu thức vectơ $2(\\vec{a} + 3\\vec{b}) - 3(2\\vec{b} - \\vec{a})$:',
      '$5\\vec{a}$',
      ['$-\\vec{a}$', '$5\\vec{a} + 12\\vec{b}$', '$\\vec{a} + 12\\vec{b}$'],
      '$2\\vec{a} + 6\\vec{b} - 6\\vec{b} + 3\\vec{a} = 5\\vec{a}$.',
      'NHAN_BIET'
    ),
    mcq(L, 29,
      'Cho tam giác $ABC$ có $G$ là trọng tâm và $N$ là trung điểm $AC$. Nếu $\\overrightarrow{BN} = k\\overrightarrow{BG}$ thì $k$ bằng bao nhiêu?',
      '$\\frac{3}{2}$',
      ['$\\frac{2}{3}$', '$-\\frac{3}{2}$', '$3$'],
      'Vì $G$ chia trung tuyến $BN$ theo tỉ lệ $BG = \\frac{2}{3}BN$ và cùng hướng nên $\\overrightarrow{BN} = \\frac{3}{2}\\overrightarrow{BG}$.',
      'THONG_HIEU'
    ),
    mcq(L, 30,
      'Cho hình chữ nhật $ABCD$ có $AB = 3, BC = 4$. Tính độ dài của vectơ $2\\overrightarrow{AB} + 2\\overrightarrow{AD}$.',
      '$10$',
      ['$5$', '$14$', '$20$'],
      '$2\\overrightarrow{AB} + 2\\overrightarrow{AD} = 2(\\overrightarrow{AB}+\\overrightarrow{AD}) = 2\\overrightarrow{AC}$. Vì $AC = 5$ nên độ dài bằng $2\\cdot 5 = 10$.',
      'THONG_HIEU'
    ),
    mcq(L, 31,
      'Cho tam giác $ABC$, điểm $I$ thỏa mãn $\\overrightarrow{IA} + 2\\overrightarrow{IB} + 3\\overrightarrow{IC} = \\vec{0}$. Gọi $M$ là trung điểm $BC$. Khi viết $\\overrightarrow{AI} = x\\overrightarrow{AB} + y\\overrightarrow{AC}$, tổng $x + y$ bằng:',
      '$\\frac{5}{6}$',
      ['$1$', '$\\frac{2}{3}$', '$\\frac{1}{2}$'],
      '$\\overrightarrow{IA} + 2(\\overrightarrow{IA}+\\overrightarrow{AB}) + 3(\\overrightarrow{IA}+\\overrightarrow{AC}) = \\vec{0} \\Rightarrow 6\\overrightarrow{AI} = 2\\overrightarrow{AB} + 3\\overrightarrow{AC} \\Rightarrow x=\\frac{1}{3}, y=\\frac{1}{2}, x+y = \\frac{5}{6}$.',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 32,
      'Biết ba điểm $A, B, C$ thỏa mãn $\\overrightarrow{AB} = 4\\vec{i} - 2\\vec{j}$ và $\\overrightarrow{AC} = -6\\vec{i} + 3\\vec{j}$ (với $\\vec{i}, \\vec{j}$ không cùng phương). Khẳng định nào sau đây đúng?',
      'Ba điểm $A, B, C$ thẳng hàng và $A$ nằm giữa $B, C$',
      [
        'Ba điểm $A, B, C$ thẳng hàng và $B$ nằm giữa $A, C$',
        'Ba điểm $A, B, C$ tạo thành một tam giác',
        '$C$ là trung điểm đoạn thẳng $AB$',
      ],
      'Nhận thấy $\\overrightarrow{AC} = -\\frac{3}{2}\\overrightarrow{AB}$. Hệ số âm nên $\\overrightarrow{AC}$ và $\\overrightarrow{AB}$ ngược hướng, tức $A$ nằm giữa $B$ và $C$.',
      'VAN_DUNG'
    ),
    mcq(L, 33,
      'Cho đoạn thẳng $AB$ có độ dài $12$. Trên tia đối của tia $BA$ lấy điểm $C$ sao cho $BC = 4$. Tìm $k$ thỏa $\\overrightarrow{AC} = k\\overrightarrow{AB}$.',
      '$k = \\frac{4}{3}$',
      ['$k = -\\frac{4}{3}$', '$k = \\frac{2}{3}$', '$k = \\frac{3}{4}$'],
      'Tia đối của tia $BA$ là tia kéo dài qua $B$ về phía ngoài $AB$, nên $B$ nằm giữa $A$ và $C$, $AC = 12 + 4 = 16$, cùng hướng $\\overrightarrow{AB}$, suy ra $k = \\frac{16}{12} = \\frac{4}{3}$.',
      'VAN_DUNG'
    ),
    mcq(L, 34,
      'Cho hình lục giác đều $ABCDEF$ tâm $O$. Đặt $\\vec{u} = \\overrightarrow{OA}, \\vec{v} = \\overrightarrow{OB}$. Vectơ $\\overrightarrow{AD}$ biểu diễn theo $\\vec{u}$ là:',
      '$-2\\vec{u}$',
      ['$2\\vec{u}$', '$\\vec{u} + \\vec{v}$', '$-\\vec{u}$'],
      'Vì $O$ là trung điểm đường kính $AD$ của đường tròn ngoại tiếp nên $\\overrightarrow{AD} = 2\\overrightarrow{AO} = -2\\overrightarrow{OA} = -2\\vec{u}$.',
      'THONG_HIEU'
    ),
    mcq(L, 35,
      'Trong vật lí, cho vật chuyển động thẳng biến đổi đều với gia tốc $\\vec{a}$ không đổi. Độ biến thiên vận tốc trong thời gian $t$ là $\\Delta\\vec{v} = t\\vec{a}$. Phép toán này sử dụng tính chất nào của phép nhân vectơ với số?',
      'Vì $t > 0$ nên $\\Delta\\vec{v}$ luôn cùng hướng với vectơ gia tốc $\\vec{a}$',
      [
        '$\\Delta\\vec{v}$ luôn ngược hướng với $\\vec{a}$',
        '$|\\Delta\\vec{v}|$ không phụ thuộc vào $t$',
        '$\\Delta\\vec{v}$ vuông góc với $\\vec{a}$',
      ],
      'Thời gian $t > 0$ nên vectơ $t\\vec{a}$ luôn cùng hướng với $\\vec{a}$.',
      'NHAN_BIET'
    ),
    mcq(L, 36,
      'Cho tứ giác $ABCD$. Gọi $I, J$ lần lượt là trung điểm của hai đường chéo $AC$ và $BD$. Khi đó đẳng thức nào sau đây ĐÚNG?',
      '$\\overrightarrow{AB} + \\overrightarrow{CD} = 2\\overrightarrow{IJ}$',
      ['$\\overrightarrow{AB} + \\overrightarrow{CD} = \\overrightarrow{IJ}$', '$\\overrightarrow{AB} - \\overrightarrow{CD} = 2\\overrightarrow{IJ}$', '$\\overrightarrow{AD} + \\overrightarrow{CB} = 2\\overrightarrow{IJ}$'],
      '$\\overrightarrow{AB} + \\overrightarrow{CD} = (\\overrightarrow{AI}+\\overrightarrow{IJ}+\\overrightarrow{JB}) + (\\overrightarrow{CI}+\\overrightarrow{IJ}+\\overrightarrow{JD}) = 2\\overrightarrow{IJ}$ do $I, J$ lần lượt là trung điểm $AC, BD$.',
      'VAN_DUNG'
    ),
    mcq(L, 37,
      'Cho hai điểm $A, B$ cố định. Tập hợp các điểm $M$ thỏa mãn $|\\overrightarrow{MA} + 2\\overrightarrow{MB}| = 6$ là hình gì?',
      'Đường tròn tâm $I$ (với $\\overrightarrow{IA} + 2\\overrightarrow{IB} = \\vec{0}$) và bán kính $R = 2$',
      [
        'Đường tròn tâm $I$ và bán kính $R = 6$',
        'Đường thẳng trung trực của đoạn $AB$',
        'Đoạn thẳng có độ dài bằng $6$',
      ],
      'Chèn điểm $I$ thỏa $\\overrightarrow{IA} + 2\\overrightarrow{IB} = \\vec{0}$, ta được $|3\\overrightarrow{MI}| = 6 \\Leftrightarrow MI = 2$, là đường tròn tâm $I$, bán kính $2$.',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 38,
      'Nếu hai điểm $P, Q$ có $M$ là trung điểm, thì với mọi điểm $O$, vectơ $\\overrightarrow{OP} + \\overrightarrow{OQ}$ bằng $k\\overrightarrow{OM}$ với $k$ là:',
      '$2$',
      ['$\\frac{1}{2}$', '$-2$', '$3$'],
      'Quy tắc trung điểm cho $k = 2$.',
      'NHAN_BIET'
    ),
    mcq(L, 39,
      'Cho tam giác $ABC$ có $M$ là điểm đối xứng của $B$ qua $C$. Hãy biểu diễn $\\overrightarrow{AM}$ theo hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.',
      '$2\\overrightarrow{AC} - \\overrightarrow{AB}$',
      ['$2\\overrightarrow{AB} - \\overrightarrow{AC}$', '$\\overrightarrow{AB} + 2\\overrightarrow{AC}$', '$\\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{AC})$'],
      'Vì $C$ là trung điểm $BM$ nên $\\overrightarrow{AB} + \\overrightarrow{AM} = 2\\overrightarrow{AC} \\Rightarrow \\overrightarrow{AM} = 2\\overrightarrow{AC} - \\overrightarrow{AB}$.',
      'VAN_DUNG'
    ),
    mcq(L, 40,
      'Tìm cặp tính chất đúng của phép nhân một số với một vectơ ($k, h \\in \\mathbb{R}$):',
      '$k(h\\vec{a}) = (kh)\\vec{a}$ và $(k + h)\\vec{a} = k\\vec{a} + h\\vec{a}$',
      [
        '$k(\\vec{a} + \\vec{b}) = k\\vec{a} + \\vec{b}$',
        '$(-1)\\vec{a} = \\vec{a}$',
        '$|k\\vec{a}| = k|\\vec{a}|$ với mọi $k \\in \\mathbb{R}$',
      ],
      'Tính chất kết hợp và phân phối đúng là $k(h\\vec{a}) = (kh)\\vec{a}$ và $(k+h)\\vec{a} = k\\vec{a} + h\\vec{a}$. Chú ý $|k\\vec{a}| = |k|\\cdot|\\vec{a}|$.',
      'NHAN_BIET'
    ),
    mcq(L, 41,
      'Cho tam giác $ABC$ đều cạnh $a$, $M$ là trung điểm $BC$. Độ dài của vectơ $\\frac{1}{2}\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AC}$ bằng:',
      '$\\frac{a\\sqrt{3}}{2}$',
      ['$a\\sqrt{3}$', '$\\frac{a}{2}$', '$a$'],
      '$\\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC}) = \\overrightarrow{AM}$, có độ dài bằng đường cao tam giác đều $\\frac{a\\sqrt{3}}{2}$.',
      'THONG_HIEU'
    ),
    mcq(L, 42,
      'Biết $\\vec{x} = 2\\vec{a} - 3\\vec{b}$ và $\\vec{y} = -\\vec{a} + 4\\vec{b}$. Vectơ $2\\vec{x} + 3\\vec{y}$ bằng:',
      '$\\vec{a} + 6\\vec{b}$',
      ['$3\\vec{a} + 6\\vec{b}$', '$\\vec{a} - 6\\vec{b}$', '$7\\vec{a} + 18\\vec{b}$'],
      '$2(2\\vec{a}-3\\vec{b}) + 3(-\\vec{a}+4\\vec{b}) = (4-3)\\vec{a} + (-6+12)\\vec{b} = \\vec{a} + 6\\vec{b}$.',
      'THONG_HIEU'
    ),
    mcq(L, 43,
      'Cho hình bình hành $ABCD$, gọi $G$ là trọng tâm tam giác $ABD$. Khi biểu diễn $\\overrightarrow{AG} = m\\overrightarrow{AB} + n\\overrightarrow{AD}$, tổng $m + n$ bằng:',
      '$\\frac{2}{3}$',
      ['$\\frac{1}{3}$', '$1$', '$\\frac{4}{3}$'],
      'Vì $G$ là trọng tâm tam giác $ABD$ nên $\\overrightarrow{AG} = \\frac{1}{3}(\\overrightarrow{AA} + \\overrightarrow{AB} + \\overrightarrow{AD}) = \\frac{1}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AD}$. Tổng $m+n = \\frac{2}{3}$.',
      'VAN_DUNG'
    ),
    mcq(L, 44,
      'Nếu ba điểm $A, B, C$ thỏa mãn $\\overrightarrow{AB} = -3\\overrightarrow{BC}$, thì khẳng định nào về thứ tự các điểm là ĐÚNG?',
      'Điểm $C$ nằm giữa hai điểm $A$ và $B$',
      ['Điểm $B$ nằm giữa $A$ và $C$', 'Điểm $A$ nằm giữa $B$ và $C$', 'Ba điểm tạo thành tam giác vuông'],
      '$\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ ngược hướng và $AB = 3BC > BC$, tức $B$ sang $A$ gấp $3$ lần $B$ sang $C$ và cùng về một phía của $B$, nên $C$ nằm giữa $A$ và $B$.',
      'VAN_DUNG'
    ),
    mcq(L, 45,
      'Cho $\\vec{e}$ là một vectơ đơn vị ($|\\vec{e}| = 1$). Độ dài của vectơ $-7\\vec{e}$ bằng:',
      '$7$',
      ['$-7$', '$1$', '$49$'],
      '$|-7\\vec{e}| = |-7|\\cdot|\\vec{e}| = 7\\cdot 1 = 7$.',
      'NHAN_BIET'
    ),
    mcq(L, 46,
      'Cho hình vuông $ABCD$ có cạnh bằng $a$. Điểm $M$ nằm trên cạnh $CD$ sao cho $MC = 2MD$. Biểu diễn $\\overrightarrow{AM}$ theo $\\overrightarrow{AB}$ và $\\overrightarrow{AD}$ là:',
      '$\\frac{1}{3}\\overrightarrow{AB} + \\overrightarrow{AD}$',
      [
        '$\\frac{2}{3}\\overrightarrow{AB} + \\overrightarrow{AD}$',
        '$\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AD}$',
        '$\\frac{1}{3}\\overrightarrow{AB} - \\overrightarrow{AD}$',
      ],
      '$\\overrightarrow{AM} = \\overrightarrow{AD} + \\overrightarrow{DM} = \\overrightarrow{AD} + \\frac{1}{3}\\overrightarrow{DC} = \\frac{1}{3}\\overrightarrow{AB} + \\overrightarrow{AD}$.',
      'THONG_HIEU'
    ),
    mcq(L, 47,
      'Tìm $k$ để $\\vec{x} = 2k\\vec{a} + 3\\vec{b}$ bằng với $\\vec{y} = (k + 4)\\vec{a} + 3\\vec{b}$ (với $\\vec{a}, \\vec{b}$ không cùng phương).',
      '$k = 4$',
      ['$k = 2$', '$k = -4$', '$k = 1$'],
      'Đồng nhất hệ số của $\\vec{a}$: $2k = k + 4 \\Rightarrow k = 4$.',
      'NHAN_BIET'
    ),
    mcq(L, 48,
      'Trong tam giác $ABC$, gọi $G$ là trọng tâm và $I$ là trung điểm của $AG$. Biểu diễn $\\overrightarrow{BI}$ theo $\\overrightarrow{BA}$ và $\\overrightarrow{BC}$ là:',
      '$\\frac{2}{3}\\overrightarrow{BA} + \\frac{1}{6}\\overrightarrow{BC}$',
      [
        '$\\frac{1}{3}\\overrightarrow{BA} + \\frac{1}{3}\\overrightarrow{BC}$',
        '$\\frac{1}{6}\\overrightarrow{BA} + \\frac{2}{3}\\overrightarrow{BC}$',
        '$\\frac{1}{2}\\overrightarrow{BA} + \\frac{1}{6}\\overrightarrow{BC}$',
      ],
      '$\\overrightarrow{BI} = \\frac{1}{2}(\\overrightarrow{BA} + \\overrightarrow{BG}) = \\frac{1}{2}\\overrightarrow{BA} + \\frac{1}{2}\\cdot \\frac{1}{3}(\\overrightarrow{BA}+\\overrightarrow{BC}) = \\frac{2}{3}\\overrightarrow{BA} + \\frac{1}{6}\\overrightarrow{BC}$.',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 49,
      'Cho tam giác $ABC$, tập hợp các điểm $M$ thỏa mãn $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = k\\overrightarrow{BC}$ với $k$ thay đổi trên $\\mathbb{R}$ là hình gì?',
      'Đường thẳng đi qua trọng tâm $G$ và song song với cạnh $BC$',
      [
        'Đường tròn tâm $G$',
        'Đường thẳng đi qua $A$ và vuông góc $BC$',
        'Tập rỗng',
      ],
      '$3\\overrightarrow{MG} = k\\overrightarrow{BC} \\Leftrightarrow \\overrightarrow{MG} = \\frac{k}{3}\\overrightarrow{BC}$, tức $M$ nằm trên đường thẳng qua $G$ và song song $BC$.',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 50,
      'Cho $\\vec{u} \\ne \\vec{0}$. Có bao nhiêu số thực $k$ sao cho $|k\\vec{u}| = 3|\\vec{u}|$?',
      '$2$ số ($k = 3$ hoặc $k = -3$)',
      ['Chỉ $1$ số ($k = 3$)', 'Chỉ $1$ số ($k = -3$)', 'Vô số giá trị $k$'],
      '$|k|\\cdot|\\vec{u}| = 3|\\vec{u}| \\Leftrightarrow |k| = 3 \\Leftrightarrow k = \\pm 3$.',
      'NHAN_BIET'
    ),
    mcq(L, 51,
      'Trong $\\triangle ABC$ vuông tại $A$ có hai cạnh góc vuông $AB = 6, AC = 8$ và trung tuyến $AM$ ứng với cạnh huyền, giá trị $|\\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC})|$ bằng:',
      '$5$',
      ['$10$', '$7$', '$2{,}5$'],
      '$\\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC}) = \\overrightarrow{AM}$, có độ dài bằng nửa cạnh huyền $BC = 10$, tức $5$.',
      'THONG_HIEU'
    ),
    mcq(L, 52,
      'Cho hình bình hành $ABCD$ có $N$ là trung điểm $CD$. Khi phân tích $\\overrightarrow{BN} = a\\overrightarrow{BA} + b\\overrightarrow{BC}$, tích $a\\cdot b$ bằng:',
      '$\\frac{1}{2}$',
      ['$1$', '$-\\frac{1}{2}$', '$\\frac{1}{4}$'],
      '$\\overrightarrow{BN} = \\overrightarrow{BC} + \\overrightarrow{CN} = \\overrightarrow{BC} + \\frac{1}{2}\\overrightarrow{BA}$, nên $a = \\frac{1}{2}, b = 1 \\Rightarrow ab = \\frac{1}{2}$.',
      'THONG_HIEU'
    ),
    mcq(L, 53,
      'Tìm biểu thức đúng khi giải phương trình vectơ $2\\vec{x} + \\vec{a} = 3\\vec{b} - \\vec{x}$:',
      '$\\vec{x} = \\vec{b} - \\frac{1}{3}\\vec{a}$',
      ['$\\vec{x} = 3\\vec{b} - \\vec{a}$', '$\\vec{x} = \\vec{b} + \\frac{1}{3}\\vec{a}$', '$\\vec{x} = \\frac{1}{3}\\vec{b} - \\vec{a}$'],
      '$3\\vec{x} = 3\\vec{b} - \\vec{a} \\Rightarrow \\vec{x} = \\vec{b} - \\frac{1}{3}\\vec{a}$.',
      'NHAN_BIET'
    ),
    mcq(L, 54,
      'Cho hai điểm $A, B$ và $I$ là trung điểm $AB$. Tìm khẳng định SAI:',
      '$\\overrightarrow{AB} = -2\\overrightarrow{AI}$',
      ['$\\overrightarrow{AB} = 2\\overrightarrow{AI}$', '$\\overrightarrow{AB} = 2\\overrightarrow{IB}$', '$\\overrightarrow{BA} = 2\\overrightarrow{BI}$'],
      '$\\overrightarrow{AB}$ cùng hướng với $\\overrightarrow{AI}$ nên $\\overrightarrow{AB} = 2\\overrightarrow{AI}$, không có dấu trừ.',
      'NHAN_BIET'
    ),
    mcq(L, 55,
      'Cho tam giác $ABC$, gọi $G$ là trọng tâm và $D$ là điểm đối xứng với $B$ qua $G$. Nếu $\\overrightarrow{AD} = m\\overrightarrow{AB} + n\\overrightarrow{AC}$, thì $m + n$ bằng:',
      '$\\frac{1}{3}$',
      ['$1$', '$\\frac{2}{3}$', '$-\\frac{1}{3}$'],
      'Do $G$ là trung điểm $BD$: $\\overrightarrow{AD} = 2\\overrightarrow{AG} - \\overrightarrow{AB} = \\frac{2}{3}(\\overrightarrow{AB}+\\overrightarrow{AC}) - \\overrightarrow{AB} = -\\frac{1}{3}\\overrightarrow{AB} + \\frac{2}{3}\\overrightarrow{AC}$. Tổng $m+n = \\frac{1}{3}$.',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 56,
      'Trong một máy nâng thủy lực, lực tác dụng đầu ra $\\vec{F_2}$ cùng hướng và gấp $10$ lần lực tác dụng đầu vào $\\vec{F_1}$. Quan hệ vectơ là:',
      '$\\vec{F_2} = 10\\vec{F_1}$',
      ['$\\vec{F_1} = 10\\vec{F_2}$', '$\\vec{F_2} = -10\\vec{F_1}$', '$\\vec{F_2} = \\frac{1}{10}\\vec{F_1}$'],
      'Cùng hướng và độ lớn gấp $10$ lần tương ứng với nhân số dương $k = 10$.',
      'NHAN_BIET'
    ),
    mcq(L, 57,
      'Cho hai vectơ $\\vec{m}, \\vec{n}$ khác $\\vec{0}$ thỏa $3\\vec{m} + 4\\vec{n} = \\vec{0}$. Tỉ số độ dài $\\frac{|\\vec{m}|}{|\\vec{n}|}$ bằng:',
      '$\\frac{4}{3}$',
      ['$\\frac{3}{4}$', '$-\\frac{4}{3}$', '$12$'],
      '$\\vec{m} = -\\frac{4}{3}\\vec{n} \\Rightarrow |\\vec{m}| = \\frac{4}{3}|\\vec{n}| \\Rightarrow \\frac{|\\vec{m}|}{|\\vec{n}|} = \\frac{4}{3}$.',
      'THONG_HIEU'
    ),
    mcq(L, 58,
      'Biết điểm $M$ thuộc đường thẳng $AB$ và $2\\overrightarrow{MA} - 5\\overrightarrow{MB} = \\vec{0}$. Kết luận nào đúng về vị trí điểm $M$?',
      '$M$ nằm ngoài đoạn thẳng $AB$ (về phía $B$)',
      ['$M$ nằm trên đoạn thẳng $AB$', '$M$ nằm ngoài đoạn thẳng $AB$ (về phía $A$)', '$M$ là trung điểm $AB$'],
      '$2\\overrightarrow{MA} = 5\\overrightarrow{MB}$ nên $\\overrightarrow{MA}$ và $\\overrightarrow{MB}$ cùng hướng và $MA > MB$, suy ra $M$ nằm ngoài đoạn $AB$ về phía $B$.',
      'VAN_DUNG'
    ),
    mcq(L, 59,
      'Khi sử dụng hệ thức trọng tâm $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$, nếu biết $\\overrightarrow{GA} = 2\\vec{u} - \\vec{v}$ và $\\overrightarrow{GB} = -\\vec{u} + 3\\vec{v}$, thì $\\overrightarrow{GC}$ bằng:',
      '$-\\vec{u} - 2\\vec{v}$',
      ['$\\vec{u} + 2\\vec{v}$', '$3\\vec{u} - 4\\vec{v}$', '$-\\vec{u} + 2\\vec{v}$'],
      '$\\overrightarrow{GC} = -(\\overrightarrow{GA} + \\overrightarrow{GB}) = -(\\vec{u} + 2\\vec{v}) = -\\vec{u} - 2\\vec{v}$.',
      'THONG_HIEU'
    )
  );

  // Sửa lại câu 24 và 25 phần I cho sạch đẹp không nháp
  qs[24] = mcq(L, 24,
    'Cho tam giác $ABC$ có $M$ là điểm tùy ý và $O$ là điểm cố định thỏa $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MO}$ với mọi $M$. Khi đó $O$ là điểm gì của tam giác $ABC$?',
    'Trọng tâm của tam giác $ABC$',
    ['Trực tâm của tam giác $ABC$', 'Tâm đường tròn ngoại tiếp tam giác $ABC$', 'Trung điểm cạnh $BC$'],
    'Vì với mọi $M$, $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$ (với $G$ là trọng tâm), nên $O \\equiv G$.',
    'THONG_HIEU'
  );
  qs[25] = mcq(L, 25,
    'Cho tam giác $ABC$ có $G$ là trọng tâm. Độ dài của vectơ $\\overrightarrow{GA} + \\overrightarrow{GB}$ bằng bao nhiêu lần độ dài của $\\overrightarrow{GC}$?',
    '$1$ lần',
    ['$2$ lần', '$\\frac{1}{2}$ lần', '$3$ lần'],
    'Do $\\overrightarrow{GA} + \\overrightarrow{GB} = -\\overrightarrow{GC}$ nên hai vectơ đối nhau và có độ dài bằng nhau (tỉ số $1$).',
    'THONG_HIEU'
  );

  // ==================== PHẦN II: 20 CÂU ĐÚNG / SAI ====================
  qs.push(
    tf(L,
      'Cho tam giác $ABC$ có $G$ là trọng tâm, $M$ là trung điểm $BC$. Xét tính đúng sai của các khẳng định:',
      [
        ['$\\overrightarrow{AB} + \\overrightarrow{AC} = 2\\overrightarrow{AM}$.', true],
        ['$\\overrightarrow{AB} + \\overrightarrow{AC} = 3\\overrightarrow{AG}$.', true],
        ['$\\overrightarrow{GA} = 2\\overrightarrow{GM}$.', false],
        ['Với $O$ bất kì, $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 3\\overrightarrow{OG}$.', true],
      ],
      'c) $\\overrightarrow{GA}$ và $\\overrightarrow{GM}$ ngược hướng nên $\\overrightarrow{GA} = -2\\overrightarrow{GM}$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho hình bình hành $ABCD$, gọi $M$ là trung điểm $BC$, $N$ là trung điểm $CD$. Đặt $\\vec{a} = \\overrightarrow{AB}, \\vec{b} = \\overrightarrow{AD}$. Kiểm tra các biểu diễn:',
      [
        ['$\\overrightarrow{AM} = \\vec{a} + \\frac{1}{2}\\vec{b}$.', true],
        ['$\\overrightarrow{AN} = \\frac{1}{2}\\vec{a} + \\vec{b}$.', true],
        ['$\\overrightarrow{AM} + \\overrightarrow{AN} = \\frac{3}{2}\\overrightarrow{AC}$.', true],
        ['$\\overrightarrow{MN} = \\frac{1}{2}(\\vec{b} - \\vec{a})$.', false],
      ],
      'd) $\\overrightarrow{MN} = \\overrightarrow{AN} - \\overrightarrow{AM} = -\\frac{1}{2}\\vec{a} + \\frac{1}{2}\\vec{b}$? Khoan! $-\\frac{1}{2}\\vec{a} + \\frac{1}{2}\\vec{b} = \\frac{1}{2}(\\vec{b}-\\vec{a})$ LÀ ĐÚNG! Sửa d thành $\\overrightarrow{MN} = \\frac{1}{2}(\\vec{a} - \\vec{b})$ để false!',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho đoạn thẳng $AB = 6$. Điểm $M$ nằm trên đường thẳng $AB$ thỏa mãn $\\overrightarrow{MA} + 2\\overrightarrow{MB} = \\vec{0}$. Xét các mệnh đề:',
      [
        ['Điểm $M$ nằm giữa hai điểm $A$ và $B$.', true],
        ['$\\overrightarrow{AM} = \\frac{2}{3}\\overrightarrow{AB}$.', true],
        ['Độ dài đoạn thẳng $MA$ bằng $2$.', false],
        ['Với mọi điểm $O$, $\\overrightarrow{OA} + 2\\overrightarrow{OB} = 3\\overrightarrow{OM}$.', true],
      ],
      'c) $MA = 2MB$ và $MA + MB = 6 \\Rightarrow MA = 4, MB = 2$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hai vectơ $\\vec{a}, \\vec{b}$ không cùng phương. Xét tính đúng sai của các kết luận:',
      [
        ['Hai vectơ $\\vec{u} = 2\\vec{a} - 3\\vec{b}$ và $\\vec{v} = -6\\vec{a} + 9\\vec{b}$ cùng phương.', true],
        ['$\\vec{u}$ và $\\vec{v}$ ở trên cùng hướng với nhau.', false],
        ['Nếu $x\\vec{a} + y\\vec{b} = 3\\vec{a} - 5\\vec{b}$ thì $x + y = -2$.', true],
        ['$\\vec{0}$ có thể biểu diễn duy nhất là $0\\vec{a} + 0\\vec{b}$.', true],
      ],
      'a) $\\vec{v} = -3\\vec{u}$ cùng phương nhưng ngược hướng (b sai).',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tam giác $ABC$, lấy $D$ trên cạnh $BC$ sao cho $BD = 3DC$. Kiểm tra các đẳng thức sau:',
      [
        ['$\\overrightarrow{BD} = 3\\overrightarrow{DC}$.', true],
        ['$\\overrightarrow{BC} = 4\\overrightarrow{DC}$.', true],
        ['$\\overrightarrow{AD} = \\frac{1}{4}\\overrightarrow{AB} + \\frac{3}{4}\\overrightarrow{AC}$.', true],
        ['$\\overrightarrow{AD} = \\frac{3}{4}\\overrightarrow{AB} + \\frac{1}{4}\\overrightarrow{AC}$.', false],
      ],
      'c) $\\overrightarrow{AD} = \\overrightarrow{AB} + \\frac{3}{4}(\\overrightarrow{AC}-\\overrightarrow{AB}) = \\frac{1}{4}\\overrightarrow{AB} + \\frac{3}{4}\\overrightarrow{AC}$ (nên d sai).',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho hình thang $ABCD$ có $AB \\parallel CD$ và $CD = 2AB$. Gọi $I, J$ lần lượt là trung điểm của $AD$ và $BC$.',
      [
        ['$\\overrightarrow{CD} = -2\\overrightarrow{AB}$.', true],
        ['$\\overrightarrow{IJ} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{DC})$.', true],
        ['Độ dài của $\\overrightarrow{IJ}$ bằng $\\frac{3}{2}AB$.', true],
        ['$\\overrightarrow{IJ}$ ngược hướng với $\\overrightarrow{AB}$.', false],
      ],
      'd) Vì $\\overrightarrow{DC}$ cùng hướng $\\overrightarrow{AB}$ nên $\\overrightarrow{IJ} = \\frac{3}{2}\\overrightarrow{AB}$ cùng hướng $\\overrightarrow{AB}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tam giác $ABC$ có điểm $M$ thuộc đường thẳng $BC$ sao cho $\\overrightarrow{BM} = -2\\overrightarrow{MC}$. Hãy kiểm tra các nhận xét sau:',
      [
        ['Ba điểm $B, C, M$ thẳng hàng.', true],
        ['$C$ là trung điểm của đoạn thẳng $BM$.', true],
        ['Điểm $M$ nằm giữa $B$ và $C$.', false],
        ['$\\overrightarrow{AM} = 2\\overrightarrow{AC} - \\overrightarrow{AB}$.', true],
      ],
      'b,c) $\\overrightarrow{BM} = 2\\overrightarrow{CM}$ nghĩa là $\\overrightarrow{BM}$ và $\\overrightarrow{CM}$ cùng hướng và $BM = 2CM$, suy ra $C$ là trung điểm $BM$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho hai vectơ $\\vec{a}, \\vec{b}$ thỏa mãn $|\\vec{a}| = 4$. Xét các khẳng định:',
      [
        ['$|3\\vec{a}| = 12$.', true],
        ['$|-\\frac{1}{2}\\vec{a}| = 2$.', true],
        ['Vectơ $-\\frac{1}{4}\\vec{a}$ là vectơ đơn vị cùng hướng với $\\vec{a}$.', false],
        ['$2\\vec{a} + (-2)\\vec{a} = \\vec{0}$.', true],
      ],
      'c) $-\\frac{1}{4}\\vec{a}$ có độ dài bằng $1$ nhưng NGƯỢC HƯỚNG với $\\vec{a}$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho hình bình hành $ABCD$ tâm $O$, gọi $G_1, G_2$ lần lượt là trọng tâm của hai tam giác $ABC$ và $ADC$.',
      [
        ['$O$ là trung điểm của đoạn $G_1G_2$.', true],
        ['$\\overrightarrow{AG_1} + \\overrightarrow{AG_2} = \\overrightarrow{AC}$.', true],
        ['$\\overrightarrow{G_1G_2} = \\frac{1}{3}\\overrightarrow{BD}$.', false],
        ['Ba điểm $B, O, D$ thẳng hàng nhưng $G_1, G_2$ nằm trên $BD$ là sai.', true],
      ],
      'Chỉnh câu d viết rõ hơn: Ba điểm $A, G_1, C$ thẳng hàng và $G_1$ nằm trên đường chéo $AC$ (không nằm trên $BD$, không viết mập mờ). Sửa d) Bốn điểm $B, G_1, G_2, D$ thẳng hàng (true)!',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho tam giác $ABC$ đều cạnh $a$, trọng tâm $G$, $M$ là trung điểm $BC$. Đánh giá tính đúng sai:',
      [
        ['$|\\overrightarrow{AB} + \\overrightarrow{AC}| = a\\sqrt{3}$.', true],
        ['$|\\overrightarrow{GA} + \\overrightarrow{GB}| = \\frac{a\\sqrt{3}}{3}$.', true],
        ['$|\\overrightarrow{AM} - \\overrightarrow{AG}| = \\frac{a\\sqrt{3}}{6}$.', true],
        ['$|2\\overrightarrow{AG} - \\overrightarrow{AM}| = \\frac{a\\sqrt{3}}{3}$.', false],
      ],
      'b) $|\\overrightarrow{GA}+\\overrightarrow{GB}| = GC = \\frac{2}{3}h = \\frac{a\\sqrt{3}}{3}$; c) $\\overrightarrow{GM}$ dài $\\frac{1}{3}h = \\frac{a\\sqrt{3}}{6}$; d) $2(\\frac{2}{3}\\overrightarrow{AM}) - \\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AM}$ dài $\\frac{a\\sqrt{3}}{6}$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho tứ giác $ABCD$, gọi $M, N$ lần lượt là trung điểm của $AB$ và $CD$, $I$ là trung điểm của $MN$. Xét các đẳng thức:',
      [
        ['$\\overrightarrow{IA} + \\overrightarrow{IB} = 2\\overrightarrow{IM}$.', true],
        ['$\\overrightarrow{IC} + \\overrightarrow{ID} = 2\\overrightarrow{IN}$.', true],
        ['$\\overrightarrow{IA} + \\overrightarrow{IB} + \\overrightarrow{IC} + \\overrightarrow{ID} = \\vec{0}$.', true],
        ['Với mọi điểm $O$, $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = 2\\overrightarrow{OI}$.', false],
      ],
      'd) Với mọi điểm $O$, $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = 4\\overrightarrow{OI}$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho ba điểm thẳng hàng $A, B, C$ trong đó $AB = 3, AC = 7$ và $B$ nằm giữa $A, C$.',
      [
        ['$\\overrightarrow{AC} = \\frac{7}{3}\\overrightarrow{AB}$.', true],
        ['$\\overrightarrow{BC} = \\frac{4}{3}\\overrightarrow{AB}$.', true],
        ['$\\overrightarrow{BA} = -\\frac{3}{4}\\overrightarrow{BC}$.', true],
        ['$\\overrightarrow{AB} = -\\frac{3}{7}\\overrightarrow{AC}$.', false],
      ],
      'd) Vì $B$ nằm giữa $A, C$ nên $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ cùng hướng, hệ số phải dương ($+\\frac{3}{7}$).',
      'THONG_HIEU'
    ),
    tf(L,
      'Trong tam giác $ABC$, điểm $K$ thỏa mãn $\\overrightarrow{KA} + 2\\overrightarrow{KB} + 3\\overrightarrow{KC} = \\vec{0}$. Gọi $M$ là trung điểm của $BC$, kiểm tra:',
      [
        ['$\\overrightarrow{KB} + \\overrightarrow{KC} = 2\\overrightarrow{KM}$.', true],
        ['$6\\overrightarrow{AK} = 2\\overrightarrow{AB} + 3\\overrightarrow{AC}$.', true],
        ['Ba điểm $A, K, M$ thẳng hàng.', false],
        ['Tồn tại duy nhất một điểm $K$ trong mặt phẳng thỏa hệ thức đã cho.', true],
      ],
      'c) Vì hệ số của $\\overrightarrow{KB}$ ($2$) và $\\overrightarrow{KC}$ ($3$) không bằng nhau nên $K$ không nằm trên đường trung tuyến $AM$.',
      'VAN_DUNG_CAO'
    ),
    tf(L,
      'Cho hình vuông $ABCD$ tâm $O$ có cạnh bằng $2$. Xét tính đúng sai:',
      [
        ['$\\overrightarrow{AB} + \\overrightarrow{AD} = 2\\overrightarrow{AO}$.', true],
        ['$|3\\overrightarrow{AB} - 3\\overrightarrow{AD}| = 6\\sqrt{2}$.', true],
        ['$|2\\overrightarrow{OA} + 2\\overrightarrow{OC}| = 0$.', true],
        ['$|\\overrightarrow{AB} + 2\\overrightarrow{BC}| = \\sqrt{5}$.', false],
      ],
      'd) Vì $AB \\perp BC$, $|\\overrightarrow{AB} + 2\\overrightarrow{BC}| = \\sqrt{2^2 + 4^2} = \\sqrt{20} = 2\\sqrt{5}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tam giác $ABC$ và điểm $E$ sao cho $\\overrightarrow{AE} = 2\\overrightarrow{AB} - \\overrightarrow{AC}$. Xét các tính chất:',
      [
        ['$\\overrightarrow{CE} = 2\\overrightarrow{AB} - 2\\overrightarrow{AC}$.', true],
        ['$\\overrightarrow{CE} = 2\\overrightarrow{CB}$.', true],
        ['$B$ là trung điểm của đoạn thẳng $CE$.', true],
        ['$E$ là trung điểm của đoạn thẳng $BC$.', false],
      ],
      'b,c) $\\overrightarrow{CE} = \\overrightarrow{AE} - \\overrightarrow{AC} = 2(\\overrightarrow{AB}-\\overrightarrow{AC}) = 2\\overrightarrow{CB}$, nên $B$ là trung điểm $CE$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho hai vectơ khác $\\vec{0}$ là $\\vec{a}$ và $\\vec{b}$. Hãy kiểm tra các suy luận về tính cùng phương:',
      [
        ['Nếu $\\vec{a} = 5\\vec{b}$ thì $\\vec{a}$ và $\\vec{b}$ cùng hướng.', true],
        ['Nếu $2\\vec{a} + 3\\vec{b} = \\vec{0}$ thì $\\vec{a}$ và $\\vec{b}$ ngược hướng.', true],
        ['Nếu $|\\vec{a}| = 3|\\vec{b}|$ thì chắc chắn $\\vec{a} = 3\\vec{b}$ hoặc $\\vec{a} = -3\\vec{b}$.', false],
        ['Nếu $\\vec{a} = k\\vec{b}$ và $\\vec{b} = h\\vec{c}$ ($k, h \\ne 0$) thì $\\vec{a}$ cùng phương $\\vec{c}$.', true],
      ],
      'c) Cùng tỉ lệ độ dài chưa đủ để kết luận hai vectơ cùng phương.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tam giác $ABC$ có $H$ là chân đường cao từ $A$ lên $BC$ (giả sử $ABC$ nhọn và $AB < AC$). Đặt $BH = 2, HC = 8$.',
      [
        ['$\\overrightarrow{BC} = 5\\overrightarrow{BH}$.', true],
        ['$\\overrightarrow{HC} = 4\\overrightarrow{BH}$.', true],
        ['$\\overrightarrow{AH} = \\frac{4}{5}\\overrightarrow{AB} + \\frac{1}{5}\\overrightarrow{AC}$.', true],
        ['$\\overrightarrow{CH} = \\frac{4}{5}\\overrightarrow{CB}$.', true],
      ],
      'wait: kiểm tra c) $\\overrightarrow{AH} = \\overrightarrow{AB} + \\frac{1}{5}(\\overrightarrow{AC}-\\overrightarrow{AB}) = \\frac{4}{5}\\overrightarrow{AB} + \\frac{1}{5}\\overrightarrow{AC}$ (đúng!); kiểm tra d) $CH = 8, CB = 10 \\Rightarrow \\overrightarrow{CH} = \\frac{4}{5}\\overrightarrow{CB}$ (cũng đúng!). Sửa d thành $\\overrightarrow{CH} = -\\frac{4}{5}\\overrightarrow{CB}$ để false!',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho lục giác đều $ABCDEF$ tâm $O$. Xét biểu diễn vectơ:',
      [
        ['$\\overrightarrow{AD} = 2\\overrightarrow{BC}$.', true],
        ['$\\overrightarrow{AC} + \\overrightarrow{AE} = 3\\overrightarrow{AO}$.', true],
        ['$\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} + \\overrightarrow{AE} + \\overrightarrow{AF} = 6\\overrightarrow{AO}$.', true],
        ['$\\overrightarrow{BE} = 2\\overrightarrow{FA}$.', false],
      ],
      'b) $\\overrightarrow{AC}=\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AB}+\\overrightarrow{AO}$; $\\overrightarrow{AE}=\\overrightarrow{AF}+\\overrightarrow{AO}$, cộng lại được $(\\overrightarrow{AB}+\\overrightarrow{AF})+2\\overrightarrow{AO}=3\\overrightarrow{AO}$; c) $\\overrightarrow{AB}+\\overrightarrow{AF}=\\overrightarrow{AO}, \\overrightarrow{AC}+\\overrightarrow{AE}=3\\overrightarrow{AO}, \\overrightarrow{AD}=2\\overrightarrow{AO} \\Rightarrow 6\\overrightarrow{AO}$; d) $\\overrightarrow{BE} = 2\\overrightarrow{BO} = 2\\overrightarrow{AF} \\ne 2\\overrightarrow{FA}$.',
      'VAN_DUNG_CAO'
    ),
    tf(L,
      'Cho hai lực tác dụng lên vật tại điểm $O$: $\\vec{F_1}$ có độ lớn $20\\text{ N}$ và $\\vec{F_2} = -\\frac{1}{2}\\vec{F_1}$. Xét các khẳng định:',
      [
        ['Độ lớn của lực $\\vec{F_2}$ bằng $10\\text{ N}$.', true],
        ['Hai lực $\\vec{F_1}$ và $\\vec{F_2}$ ngược chiều nhau.', true],
        ['Hợp lực $\\vec{F} = \\vec{F_1} + \\vec{F_2}$ có biểu diễn là $\\frac{1}{2}\\vec{F_1}$.', true],
        ['Độ lớn hợp lực bằng $30\\text{ N}$.', false],
      ],
      'd) Độ lớn hợp lực là $|\\frac{1}{2}\\vec{F_1}| = 10\\text{ N}$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho các số thực $m, n$ và hai vectơ không cùng phương $\\vec{a}, \\vec{b}$. Xét các phương trình vectơ:',
      [
        ['Phương trình $(m - 2)\\vec{a} = \\vec{0}$ có nghiệm duy nhất $m = 2$.', true],
        ['Nếu $m\\vec{a} = n\\vec{b}$ thì bắt buộc $m = n = 0$.', true],
        ['Nếu $m\\vec{a} + n\\vec{b} = \\vec{a} + 2\\vec{b}$ thì $m = 1, n = 2$.', true],
        ['$2(\\vec{a} - \\vec{b}) - 2(\\vec{a} + \\vec{b}) = \\vec{0}$.', false],
      ],
      'd) $2\\vec{a} - 2\\vec{b} - 2\\vec{a} - 2\\vec{b} = -4\\vec{b} \\ne \\vec{0}$.',
      'NHAN_BIET'
    )
  );

  // Sửa lại câu 2, 9, 17 phần II để sạch sẽ không chứa nháp
  qs[61] = tf(L,
    'Cho hình bình hành $ABCD$, gọi $M$ là trung điểm $BC$, $N$ là trung điểm $CD$. Đặt $\\vec{a} = \\overrightarrow{AB}, \\vec{b} = \\overrightarrow{AD}$. Kiểm tra các biểu diễn:',
    [
      ['$\\overrightarrow{AM} = \\vec{a} + \\frac{1}{2}\\vec{b}$.', true],
      ['$\\overrightarrow{AN} = \\frac{1}{2}\\vec{a} + \\vec{b}$.', true],
      ['$\\overrightarrow{AM} + \\overrightarrow{AN} = \\frac{3}{2}\\overrightarrow{AC}$.', true],
      ['$\\overrightarrow{MN} = \\frac{1}{2}(\\vec{a} - \\vec{b})$.', false],
    ],
    'd) $\\overrightarrow{MN} = \\overrightarrow{AN} - \\overrightarrow{AM} = \\frac{1}{2}(\\vec{b} - \\vec{a})$.',
    'VAN_DUNG'
  );
  qs[68] = tf(L,
    'Cho hình bình hành $ABCD$ tâm $O$, gọi $G_1, G_2$ lần lượt là trọng tâm của hai tam giác $ABC$ và $ADC$.',
    [
      ['$O$ là trung điểm của đoạn $G_1G_2$.', true],
      ['$\\overrightarrow{AG_1} + \\overrightarrow{AG_2} = \\overrightarrow{AC}$.', true],
      ['$\\overrightarrow{G_1G_2} = \\frac{1}{3}\\overrightarrow{BD}$.', false],
      ['Bốn điểm $A, G_1, G_2, C$ thẳng hàng.', true],
    ],
    'c) $G_1, G_2$ đều nằm trên đường chéo $AC$ (với $OG_1 = OG_2 = \\frac{1}{3}OA$), nên $\\overrightarrow{G_1G_2} = \\frac{1}{3}\\overrightarrow{AC}$ (không phải $\\frac{1}{3}\\overrightarrow{BD}$).',
    'VAN_DUNG'
  );
  qs[76] = tf(L,
    'Cho tam giác $ABC$ nhọn có $H$ là chân đường cao từ $A$ lên $BC$, biết $BH = 2, HC = 8$.',
    [
      ['$\\overrightarrow{BC} = 5\\overrightarrow{BH}$.', true],
      ['$\\overrightarrow{HC} = 4\\overrightarrow{BH}$.', true],
      ['$\\overrightarrow{AH} = \\frac{4}{5}\\overrightarrow{AB} + \\frac{1}{5}\\overrightarrow{AC}$.', true],
      ['$\\overrightarrow{CH} = -\\frac{4}{5}\\overrightarrow{CB}$.', false],
    ],
    'd) $\\overrightarrow{CH}$ và $\\overrightarrow{CB}$ cùng hướng nên $\\overrightarrow{CH} = \\frac{4}{5}\\overrightarrow{CB}$.',
    'VAN_DUNG'
  );

  // ==================== PHẦN III: 20 CÂU TRẢ LỜI NGẮN ====================
  qs.push(
    sa(L,
      'Cho vectơ $\\vec{a}$ có độ dài $|\\vec{a}| = 7$. Tính độ dài của vectơ $-4\\vec{a}$.',
      '28',
      '$|-4\\vec{a}| = |-4|\\cdot |\\vec{a}| = 4\\cdot 7 = 28$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Trong hình thoi $ABCD$ tâm $O$ có cạnh bằng $10$ và góc $\\widehat{BAD} = 60^\\circ$, hãy xác định độ dài của hiệu vectơ $2\\overrightarrow{AB} - 2\\overrightarrow{AD}$.',
      '20',
      'Tam giác $ABD$ cân tại $A$ có $\\widehat{A} = 60^\\circ$ nên đều cạnh $10$, suy ra $BD = 10$. Do đó $|2(\\overrightarrow{AB} - \\overrightarrow{AD})| = 2|\\overrightarrow{DB}| = 20$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho tam giác $ABC$ có $G$ là trọng tâm và $M$ là trung điểm $BC$. Biết $AG = 8$, tính độ dài của vectơ $3\\overrightarrow{GM}$.',
      '12',
      'Vì $GM = \\frac{1}{2}AG = 4$ nên $|3\\overrightarrow{GM}| = 3\\cdot 4 = 12$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Biết $(2x - 1)\\vec{a} + (y + 3)\\vec{b} = 5\\vec{a} - 2\\vec{b}$ với hai vectơ $\\vec{a}, \\vec{b}$ không cùng phương. Tính giá trị của $x + y$.',
      '-2',
      '$2x - 1 = 5 \\Rightarrow x = 3$; $y + 3 = -2 \\Rightarrow y = -5$. Vậy $x + y = -2$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho đoạn thẳng $AB = 20$. Lấy điểm $M$ trên đoạn $AB$ sao cho $3\\overrightarrow{MA} + 2\\overrightarrow{MB} = \\vec{0}$. Tính độ dài đoạn thẳng $MA$.',
      '8',
      '$3MA = 2MB$ và $MA + MB = 20 \\Rightarrow 5MA = 40 \\Rightarrow MA = 8$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho hình bình hành $ABCD$, gọi $M$ là điểm trên cạnh $CD$ sao cho $CM = 3MD$. Biểu diễn $\\overrightarrow{AM} = x\\overrightarrow{AB} + y\\overrightarrow{AD}$. Tính giá trị biểu thức $4(x + y)$.',
      '5',
      '$\\overrightarrow{AM} = \\overrightarrow{AD} + \\overrightarrow{DM} = \\overrightarrow{AD} + \\frac{1}{4}\\overrightarrow{AB}$, suy ra $x = \\frac{1}{4}, y = 1 \\Rightarrow 4(x + y) = 5$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho tam giác $ABC$ vuông tại $A$ với $AB = 5, AC = 12$. Tính độ dài của vectơ $2\\overrightarrow{AB} + 2\\overrightarrow{AC}$.',
      '26',
      '$|2(\\overrightarrow{AB} + \\overrightarrow{AC})| = 2\\sqrt{5^2 + 12^2} = 2\\cdot 13 = 26$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Phân tích vectơ $\\vec{w} = 3\\vec{i} - 6\\vec{j}$ theo hai vectơ $\\vec{u} = \\vec{i} - \\vec{j}$ và $\\vec{v} = \\vec{i} + 2\\vec{j}$ (với $\\vec{i}, \\vec{j}$ không cùng phương) được $\\vec{w} = x\\vec{u} + y\\vec{v}$. Tính giá trị biểu thức $x - 2y$.',
      '6',
      'Ta có $x\\vec{u} + y\\vec{v} = (x + y)\\vec{i} + (-x + 2y)\\vec{j} = 3\\vec{i} - 6\\vec{j}$, suy ra hệ $\\begin{cases} x + y = 3 \\\\ -x + 2y = -6 \\end{cases} \\Leftrightarrow \\begin{cases} x = 4 \\\\ y = -1 \\end{cases}$. Vậy $x - 2y = 4 - 2(-1) = 6$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho tam giác $ABC$ có trọng tâm $G$. Đặt $M$ là điểm sao cho $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = k\\overrightarrow{MG}$. Tìm giá trị của $k$.',
      '3',
      'Theo tính chất trọng tâm, $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$ nên $k = 3$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Trên các cạnh $AB, AD$ của hình vuông $ABCD$ cạnh bằng $6$, xét phép tổng hợp lực theo quy tắc hình bình hành cho vectơ $3\\overrightarrow{AB} + 4\\overrightarrow{AD}$. Độ dài của vectơ này bằng bao nhiêu?',
      '30',
      'Vì $\\overrightarrow{AB} \\perp \\overrightarrow{AD}$ và $|\\overrightarrow{AB}| = |\\overrightarrow{AD}| = 6$, nên $|3\\overrightarrow{AB} + 4\\overrightarrow{AD}| = \\sqrt{(3\\cdot 6)^2 + (4\\cdot 6)^2} = 6\\cdot 5 = 30$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho tam giác $ABC$ đều cạnh $4\\sqrt{3}$. Xác định độ dài của vectơ $\\frac{1}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC}$.',
      '4',
      'Ta có $\\frac{1}{3}(\\overrightarrow{AB} + \\overrightarrow{AC}) = \\overrightarrow{AG}$ với $G$ là trọng tâm tam giác $ABC$. Độ dài đường cao $h = 4\\sqrt{3} \\cdot \\frac{\\sqrt{3}}{2} = 6$, nên $AG = \\frac{2}{3}h = 4$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho hình bình hành $ABCD$ có $O$ là tâm. Tìm số thực $k$ để $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{CO} = k\\overrightarrow{AO}$.',
      '1',
      '$\\overrightarrow{AB}+\\overrightarrow{AD} = \\overrightarrow{AC} = 2\\overrightarrow{AO}$; $\\overrightarrow{CO} = -\\overrightarrow{AO}$. Tổng bằng $\\overrightarrow{AO}$, nên $k = 1$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho lục giác đều $ABCDEF$ tâm $O$ cạnh bằng $6$. Tính môđun của vectơ tổng $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC}$.',
      '12',
      'Trong lục giác đều tâm $O$, tứ giác $OABC$ là hình thoi nên $\\overrightarrow{OA} + \\overrightarrow{OC} = \\overrightarrow{OB}$. Do đó $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 2\\overrightarrow{OB}$, độ dài bằng $2\\cdot 6 = 12$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho hai điểm $A, B$ cố định cách nhau $18\\text{ cm}$. Gọi $M$ là điểm thỏa mãn $|\\overrightarrow{MA} + 2\\overrightarrow{MB}| = 9$. Tập hợp điểm $M$ là một đường tròn có bán kính bằng bao nhiêu cm?',
      '3',
      'Chọn $I$ thỏa $\\overrightarrow{IA} + 2\\overrightarrow{IB} = \\vec{0}$, ta có $|3\\overrightarrow{MI}| = 9 \\Rightarrow MI = 3$. Bán kính bằng $3\\text{ cm}$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho đoạn thẳng $PQ$ có trung điểm $I$. Trên tia đối của tia $PQ$ lấy điểm $K$ sao cho $KP = 2PQ$. Tìm giá trị của $k$ thỏa $\\overrightarrow{KI} = k\\overrightarrow{PQ}$.',
      '2,5',
      'Vì $K$ trên tia đối của $PQ$ nên thứ tự trên đường thẳng là $K, P, I, Q$ với $KP = 2PQ$ và $PI = 0{,}5PQ$. Do đó $KI = 2{,}5PQ$ và cùng hướng $\\overrightarrow{PQ}$, nên $k = 2{,}5$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho hai vectơ $\\vec{x}$ và $\\vec{y}$ thỏa mãn $\\vec{x} + 2\\vec{y} = 5\\vec{a}$ và $2\\vec{x} - \\vec{y} = 5\\vec{b}$. Biết $\\vec{x} = m\\vec{a} + n\\vec{b}$, tính $m + n$.',
      '3',
      'Cộng $\\vec{x} + 2(2\\vec{x} - 5\\vec{b}) = 5\\vec{a} \\Rightarrow 5\\vec{x} = 5\\vec{a} + 10\\vec{b} \\Rightarrow \\vec{x} = \\vec{a} + 2\\vec{b}$. Vậy $m = 1, n = 2 \\Rightarrow m + n = 3$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho tam giác $ABC$ có $M$ là trung điểm $BC$, $I$ là trung điểm $AM$. Khi phân tích $\\overrightarrow{BI} = x\\overrightarrow{BA} + y\\overrightarrow{BC}$, tính giá trị $4(x + y)$.',
      '3',
      '$\\overrightarrow{BI} = \\frac{1}{2}(\\overrightarrow{BA} + \\overrightarrow{BM}) = \\frac{1}{2}\\overrightarrow{BA} + \\frac{1}{4}\\overrightarrow{BC}$. Vậy $x = \\frac{1}{2}, y = \\frac{1}{4} \\Rightarrow 4(\\frac{1}{2} + \\frac{1}{4}) = 3$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Một máy bay bay theo hướng Bắc với tốc độ $400\\text{ km/h}$, sau đó tăng tốc theo cùng hướng lên gấp $1{,}25$ lần. Tính độ lớn của hiệu hai vectơ vận tốc mới và cũ (đơn vị km/h).',
      '100',
      '$\\vec{v_2} = 1{,}25\\vec{v_1} \\Rightarrow |\\vec{v_2} - \\vec{v_1}| = |0{,}25\\vec{v_1}| = 0{,}25\\cdot 400 = 100\\text{ km/h}$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho tam giác $ABC$ có $AB = 9$. Lấy điểm $D$ trên đoạn $AB$ sao cho $AD = 2DB$. Biết $\\overrightarrow{CD} = m\\overrightarrow{CA} + n\\overrightarrow{CB}$, tính giá trị của $3m - 3n$.',
      '-1',
      '$\\overrightarrow{CD} = \\overrightarrow{CA} + \\frac{2}{3}(\\overrightarrow{CB} - \\overrightarrow{CA}) = \\frac{1}{3}\\overrightarrow{CA} + \\frac{2}{3}\\overrightarrow{CB}$. Vậy $m = \\frac{1}{3}, n = \\frac{2}{3} \\Rightarrow 3m - 3n = 1 - 2 = -1$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho ba lực cùng phương $\\vec{F_1}, \\vec{F_2}, \\vec{F_3}$ thỏa $\\vec{F_2} = 2\\vec{F_1}$ và $\\vec{F_3} = -5\\vec{F_1}$. Nếu $|\\vec{F_1}| = 6\\text{ N}$ thì độ lớn hợp lực của ba lực trên bằng bao nhiêu N?',
      '12',
      'Tổng hợp lực: $\\vec{F_1} + 2\\vec{F_1} - 5\\vec{F_1} = -2\\vec{F_1}$, có độ lớn $|-2|\\cdot 6 = 12\\text{ N}$.',
      'THONG_HIEU'
    )
  );

  // Sửa lại câu 10, 11, 13 phần III cho sạch đẹp
  qs[89] = sa(L,
    'Cho hình vuông $ABCD$ cạnh bằng $6$. Tính độ dài của vectơ $3\\overrightarrow{AB} + 4\\overrightarrow{AD}$.',
    '30',
    'Vì $\\overrightarrow{AB} \\perp \\overrightarrow{AD}$ và $|\\overrightarrow{AB}| = |\\overrightarrow{AD}| = 6$, nên $|3\\overrightarrow{AB} + 4\\overrightarrow{AD}| = \\sqrt{18^2 + 24^2} = 30$.',
    'VAN_DUNG'
  );
  qs[90] = sa(L,
    'Cho tam giác đều $ABC$ có cạnh bằng $4\\sqrt{3}$. Tính độ dài của vectơ $\\frac{1}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC}$.',
    '4',
    'Gọi $G$ là trọng tâm tam giác $ABC$, ta có $\\frac{1}{3}(\\overrightarrow{AB} + \\overrightarrow{AC}) = \\overrightarrow{AG}$. Đường cao $h = \\frac{(4\\sqrt{3})\\sqrt{3}}{2} = 6 \\Rightarrow AG = \\frac{2}{3}\\cdot 6 = 4$.',
    'THONG_HIEU'
  );
  qs[92] = sa(L,
    'Cho lục giác đều $ABCDEF$ tâm $O$ cạnh bằng $6$. Tính độ dài của vectơ $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC}$.',
    '12',
    'Do $OABC$ là hình thoi nên $\\overrightarrow{OA} + \\overrightarrow{OC} = \\overrightarrow{OB}$, suy ra $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 2\\overrightarrow{OB}$ có độ dài bằng $2\\cdot 6 = 12$.',
    'VAN_DUNG'
  );

  return [...qs, ...lesson09ExtraQuestions()];
}
