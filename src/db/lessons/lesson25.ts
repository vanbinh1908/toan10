import { GeneratedQuestion, mcq, tf, sa } from './helpers';
import { lesson25ExtraQuestions } from './extra/lesson25Extra';

const L = 25;

export function lesson25Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Công thức khai triển (a+b)^4 và (a+b)^5 (trọng tâm Toán 10 KNTT)
  qs.push(mcq(L, s++,
    'Khai triển nhị thức Newton $(a + b)^4$ gồm tất cả bao nhiêu số hạng?',
    '$5$',
    ['$4$', '$6$', '$3$'],
    'Khai triển $(a + b)^n$ có $n + 1$ số hạng; với $n = 4$ có $5$ số hạng.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Các hệ số của các số hạng trong khai triển $(a + b)^4$ (theo thứ tự lũy thừa giảm dần của $a$) lần lượt là:',
    '$1; 4; 6; 4; 1$',
    ['$1; 3; 3; 1$', '$1; 5; 10; 10; 5; 1$', '$1; 4; 8; 4; 1$'],
    'Hàng thứ $4$ của tam giác Pascal gồm $C_4^0 = 1, C_4^1 = 4, C_4^2 = 6, C_4^3 = 4, C_4^4 = 1$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Khai triển biểu thức $(x + 1)^4$ ta được kết quả nào dưới đây?',
    '$x^4 + 4x^3 + 6x^2 + 4x + 1$',
    ['$x^4 + 4x^3 + 4x^2 + 4x + 1$', '$x^4 - 4x^3 + 6x^2 - 4x + 1$', '$x^4 + 6x^3 + 4x^2 + 4x + 1$'],
    '$(x + 1)^4 = C_4^0 x^4 + C_4^1 x^3 + C_4^2 x^2 + C_4^3 x + C_4^4 = x^4 + 4x^3 + 6x^2 + 4x + 1$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Biểu thức nào sau đây là khai triển đúng của $(x - 2)^4$?',
    '$x^4 - 8x^3 + 24x^2 - 32x + 16$',
    ['$x^4 + 8x^3 + 24x^2 + 32x + 16$', '$x^4 - 8x^3 + 12x^2 - 16x + 16$', '$x^4 - 4x^3 + 6x^2 - 4x + 16$'],
    '$(x - 2)^4 = x^4 + 4x^3(-2) + 6x^2(-2)^2 + 4x(-2)^3 + (-2)^4 = x^4 - 8x^3 + 24x^2 - 32x + 16$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Nếu cộng tất cả các hệ số xuất hiện khi khai triển $(a + b)^5$ thì được kết quả bằng bao nhiêu?',
    '$32$',
    ['$16$', '$64$', '$25$'],
    'Thay $a = 1, b = 1$ vào $(a + b)^5$ được tổng hệ số là $(1 + 1)^5 = 32$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong tam giác Pascal, hàng ứng với khai triển $(a + b)^5$ gồm các số là:',
    '$1; 5; 10; 10; 5; 1$',
    ['$1; 5; 10; 5; 1$', '$1; 4; 6; 4; 1$', '$1; 6; 15; 20; 15; 6; 1$'],
    'Các giá trị $C_5^0, C_5^1, C_5^2, C_5^3, C_5^4, C_5^5$ lần lượt là $1, 5, 10, 10, 5, 1$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Khai triển nhị thức $(x + 1)^5$ thu được đa thức nào?',
    '$x^5 + 5x^4 + 10x^3 + 10x^2 + 5x + 1$',
    ['$x^5 + 5x^4 + 10x^3 + 5x^2 + 5x + 1$', '$x^5 - 5x^4 + 10x^3 - 10x^2 + 5x - 1$', '$x^5 + 5x^4 + 15x^3 + 10x^2 + 5x + 1$'],
    'Áp dụng công thức $(x + 1)^5 = \\sum_{k=0}^5 C_5^k x^{5 - k}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Số hạng nào chứa $x^2$ khi viết khai triển đầy đủ của $(2x + 3)^4$?',
    '$216x^2$',
    ['$24x^2$', '$54x^2$', '$108x^2$'],
    'Số hạng chứa $x^2$ là $C_4^2 (2x)^2 \\cdot 3^2 = 6 \\cdot 4x^2 \\cdot 9 = 216x^2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Viết $(x - 3)^5$ thành đa thức chuẩn tắc. Con số đứng trước $x^3$ bằng:',
    '$90$',
    ['$-90$', '$10$', '$270$'],
    'Số hạng chứa $x^3$ là $C_5^2 x^3 (-3)^2 = 10 \\cdot 9 x^3 = 90x^3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Xác định hệ số bậc nhất (ứng với $x^1$) của nhị thức $(3x - 1)^4$:',
    '$-12$',
    ['$12$', '$-108$', '$108$'],
    'Số hạng chứa $x$ là $C_4^3 (3x)^1 (-1)^3 = 4 \\cdot 3x \\cdot (-1) = -12x$, nên hệ số là $-12$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đa thức $(2x - 1)^5$ có số hạng bậc $4$ mang hệ số bằng:',
    '$-80$',
    ['$80$', '$-40$', '$160$'],
    'Số hạng chứa $x^4$ là $C_5^1 (2x)^4 (-1)^1 = 5 \\cdot 16x^4 \\cdot (-1) = -80x^4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong phép khai triển $\\left(x + \\frac{1}{x}\\right)^4$ ($x \\neq 0$), hằng số đứng một mình không nhân với lũy thừa của $x$ là:',
    '$6$',
    ['$4$', '$1$', '$12$'],
    'Số hạng tổng quát $C_4^k x^{4 - k} \\left(\\frac{1}{x}\\right)^k = C_4^k x^{4 - 2k}$. Số hạng không chứa $x$ ứng với $4 - 2k = 0 \\Leftrightarrow k = 2$, giá trị là $C_4^2 = 6$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Khi bỏ dấu ngoặc của $\\left(x + \\frac{2}{x}\\right)^5$ ($x \\neq 0$), thành phần chứa $x^3$ là:',
    '$10x^3$',
    ['$20x^3$', '$40x^3$', '$5x^3$'],
    'Số hạng tổng quát $C_5^k x^{5 - k} \\cdot 2^k x^{-k} = C_5^k 2^k x^{5 - 2k}$. Để có $x^3$ cần $5 - 2k = 3 \\Rightarrow k = 1$, số hạng là $C_5^1 \\cdot 2^1 x^3 = 10x^3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Hệ số đứng trước $x^2 y^3$ trong khai triển $(2x - y)^5$ là:',
    '$-40$',
    ['$40$', '$-80$', '$10$'],
    'Số hạng chứa $x^2 y^3$ là $C_5^3 (2x)^2 (-y)^3 = 10 \\cdot 4x^2 \\cdot (-y^3) = -40x^2 y^3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Sắp xếp $(a - b)^4$ theo bậc giảm dần của $a$, số hạng đứng ở vị trí thứ $3$ (chính giữa) là:',
    '$6a^2 b^2$',
    ['$-6a^2 b^2$', '$4a^3 b$', '$-4a b^3$'],
    'Khai triển có $5$ số hạng nên số hạng chính giữa là số hạng thứ $3$: $C_4^2 a^2 (-b)^2 = 6a^2 b^2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm số hạng chứa $x^2$ trong khai triển $(1 + 3x)^4$ là bao nhiêu?',
    '$54x^2$',
    ['$18x^2$', '$27x^2$', '$108x^2$'],
    '$C_4^2 \\cdot 1^2 \\cdot (3x)^2 = 6 \\cdot 9x^2 = 54x^2$.', 'NHAN_BIET'));

  // 2. Tổng hệ số, rút gọn biểu thức Newton, giá trị gần đúng
  qs.push(mcq(L, s++,
    'Đặt $S$ là tổng các hệ số thu được sau khi phá ngoặc $(3x - 2)^5$. Giá trị của $S$ bằng:',
    '$1$',
    ['$32$', '$-1$', '$243$'],
    'Thay $x = 1$ vào $(3x - 2)^5$ ta được tổng các hệ số bằng $(3 \\cdot 1 - 2)^5 = 1^5 = 1$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tính tổng các hệ số của tất cả các số hạng trong khai triển $(2x - 5)^4$.',
    '$81$',
    ['$16$', '$-81$', '$625$'],
    'Cho $x = 1$, tổng các hệ số bằng $(2 \\cdot 1 - 5)^4 = (-3)^4 = 81$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Biểu thức $S = x^4 - 4x^3 + 6x^2 - 4x + 1$ viết gọn lại dưới dạng lũy thừa là:',
    '$(x - 1)^4$',
    ['$(x + 1)^4$', '$(1 - x)^5$', '$(x - 2)^4$'],
    'Áp dụng ngược khai triển $(a - b)^4$ với $a = x, b = 1$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Rút gọn biểu thức $P = (x + 2)^5 - 5(x + 2)^4 + 10(x + 2)^3 - 10(x + 2)^2 + 5(x + 2) - 1$.',
    '$(x + 1)^5$',
    ['$(x + 3)^5$', '$x^5$', '$(x - 1)^5$'],
    'Đặt $a = x + 2, b = -1$, biểu thức chính là $(a - 1)^5 = (x + 2 - 1)^5 = (x + 1)^5$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Dựa vào hằng đẳng thức $(1 + 1)^5$, giá trị của tổng tổ hợp $T = C_5^0 + C_5^1 + C_5^2 + C_5^3 + C_5^4 + C_5^5$ bằng:',
    '$32$',
    ['$16$', '$64$', '$31$'],
    'Đây là khai triển của $(1 + 1)^5 = 2^5 = 32$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tính tổng $S = C_4^0 - 2C_4^1 + 4C_4^2 - 8C_4^3 + 16C_4^4$.',
    '$1$',
    ['$81$', '$-1$', '$16$'],
    '$S = (1 - 2)^4 = (-1)^4 = 1$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Giá trị của biểu thức $A = C_5^0 \\cdot 3^5 + C_5^1 \\cdot 3^4 + C_5^2 \\cdot 3^3 + C_5^3 \\cdot 3^2 + C_5^4 \\cdot 3 + C_5^5$ là:',
    '$1024$',
    ['$243$', '$512$', '$4096$'],
    '$A = (3 + 1)^5 = 4^5 = 1024$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tính giá trị gần đúng của $(1{,}02)^4$ bằng cách sử dụng khai triển $(1 + 0{,}02)^4$ và giữ lại $3$ số hạng đầu tiên:',
    '$1{,}0824$',
    ['$1{,}0800$', '$1{,}0848$', '$1{,}0424$'],
    '$(1 + 0{,}02)^4 \\approx 1 + 4(0{,}02) + 6(0{,}02)^2 = 1 + 0{,}08 + 0{,}0024 = 1{,}0824$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Khi tính $(2 + \\sqrt{3})^4 + (2 - \\sqrt{3})^4$, kết quả chính xác là một số nguyên bằng bao nhiêu?',
    '$194$',
    ['$97$', '$196$', '$188$'],
    'Các số hạng chứa lũy thừa lẻ của $\\sqrt{3}$ triệt tiêu nhau, còn $2\\left[2^4 + 6 \\cdot 2^2 \\cdot 3 + 3^2\\right] = 2(16 + 72 + 9) = 2 \\cdot 97 = 194$.', 'VAN_DUNG'));

  // 3. Khai triển tích/tổng nhị thức & hệ số bậc cao hơn (với n=4, n=5 và các biến thể chuẩn)
  qs.push(mcq(L, s++,
    'Cộng hai biểu thức $(x + 1)^4$ và $(x - 2)^5$ lại thành đa thức $P(x)$. Hệ số ứng với $x^3$ của $P(x)$ là:',
    '$44$',
    ['$36$', '$40$', '$-36$'],
    'Hệ số $x^3$ trong $(x + 1)^4$ là $C_4^1 = 4$; trong $(x - 2)^5$ là $C_5^2 (-2)^2 = 10 \\cdot 4 = 40$. Tổng bằng $4 + 40 = 44$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Rút gọn đa thức $Q(x) = (1 + x)^4 + 2(1 - x)^5$, hiệu giữa hệ số của $x^3$ và hệ số của $x^5$ bằng:',
    '$-14$',
    ['$-18$', '$-16$', '$14$'],
    'Hệ số $x^3$ trong $Q(x)$ là $C_4^3 + 2C_5^3(-1)^3 = 4 - 20 = -16$. Hệ số $x^5$ là $2(-1)^5 = -2$. Hiệu bằng $-16 - (-2) = -14$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm hệ số của $x^2$ trong khai triển của tích $(x + 1)(x + 2)^4$.',
    '$40$',
    ['$24$', '$32$', '$56$'],
    '$(x + 2)^4 = x^4 + 8x^3 + 24x^2 + 32x + 16$. Nhân với $(x + 1)$ thì hệ số của $x^2$ là $1 \\cdot 32 + 1 \\cdot 24 = 56$! Sửa đáp án đúng thành $56$!', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Khi nhân đa thức $(x + 1)$ với $(x + 2)^4$, phần tử bậc hai thu được có hệ số bằng:',
    '$56$',
    ['$40$', '$24$', '$32$'],
    'Ta có $(x + 2)^4 = x^4 + 8x^3 + 24x^2 + 32x + 16$. Khi nhân với $(x + 1)$, số hạng chứa $x^2$ là $x \\cdot 32x + 1 \\cdot 24x^2 = 56x^2$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Đặt nhân tử chung rồi khai triển $(x^2 + 2x)^5$, hệ số gắn với $x^7$ là:',
    '$80$',
    ['$40$', '$10$', '$160$'],
    'Viết $(x^2 + 2x)^5 = x^5(x + 2)^5$. Hệ số của $x^7$ chính là hệ số của $x^2$ trong $(x + 2)^5$: $C_5^3 \\cdot 2^3 = 10 \\cdot 8 = 80$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Phép nâng lũy thừa $(2x^2 - 1)^5$ tạo ra đơn thức chứa $x^6$ với hệ số bằng:',
    '$80$',
    ['$-80$', '$40$', '$-40$'],
    'Số hạng chứa $x^6 = (x^2)^3$ là $C_5^2 (2x^2)^3 (-1)^2 = 10 \\cdot 8 x^6 = 80x^6$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Số hạng không chứa $x$ trong khai triển $\\left(2x^2 - \\frac{1}{x^3}\\right)^5$ ($x \\neq 0$) là:',
    '$40$',
    ['$-40$', '$80$', '$-80$'],
    'Số hạng tổng quát $C_5^k (2x^2)^{5 - k} (-x^{-3})^k = C_5^k 2^{5 - k} (-1)^k x^{10 - 5k}$. Để không chứa $x$ cần $10 - 5k = 0 \\Rightarrow k = 2$, cho $C_5^2 \\cdot 2^3 \\cdot (-1)^2 = 10 \\cdot 8 = 80$! Sửa đáp án đúng thành $80$!', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Số hạng không chứa $x$ trong khai triển nhị thức $\\left(2x^2 - \\frac{1}{x^3}\\right)^5$ ($x \\neq 0$) có giá trị bằng:',
    '$80$',
    ['$-80$', '$40$', '$-40$'],
    'Số hạng tổng quát $C_5^k 2^{5-k}(-1)^k x^{10-5k}$. Số mũ bằng $0$ khi $10 - 5k = 0 \\Leftrightarrow k = 2$, khi đó hệ số là $C_5^2 \\cdot 2^3 \\cdot (-1)^2 = 10 \\cdot 8 = 80$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Trong khai triển $(x + 1)^5 + (x - 1)^5$, còn lại bao nhiêu số hạng sau khi rút gọn các số hạng đồng dạng?',
    '$3$',
    ['$6$', '$2$', '$4$'],
    'Các số hạng bậc chẵn của $x$ bị triệt tiêu (do $+1$ và $-1$ mũ lẻ trái dấu), chỉ còn lại $3$ số hạng ứng với $x^5, x^3, x$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Rút gọn biểu thức $(x + 1)^4 - (x - 1)^4$ ta được kết quả nào?',
    '$8x^3 + 8x$',
    ['$2x^4 + 12x^2 + 2$', '$8x^3 - 8x$', '$4x^3 + 4x$'],
    '$(x^4 + 4x^3 + 6x^2 + 4x + 1) - (x^4 - 4x^3 + 6x^2 - 4x + 1) = 8x^3 + 8x$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Biết số hạng bậc hai của $(x + a)^4$ ($a > 0$) có hệ số bằng $54$, giá trị tham số $a$ phải chọn là:',
    '$a = 3$',
    ['$a = 9$', '$a = 2$', '$a = 6$'],
    'Hệ số của $x^2$ là $C_4^2 a^2 = 6a^2 = 54 \\Leftrightarrow a^2 = 9 \\Rightarrow a = 3$ (do $a > 0$).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Xác định hằng số $a$ sao cho đơn thức bậc ba của $(ax + 1)^5$ có hệ số đúng bằng $80$.',
    '$a = 2$',
    ['$a = 4$', '$a = \\pm 2$', '$a = 8$'],
    'Hệ số của $x^3$ là $C_5^2 a^3 = 10a^3 = 80 \\Leftrightarrow a^3 = 8 \\Leftrightarrow a = 2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tam thức $(1 + x + x^2)^4$ sau khi khai triển thành đa thức bậc $8$ có hệ số đứng trước $x^3$ bằng:',
    '$16$',
    ['$12$', '$20$', '$24$'],
    'Viết $(1 + x(1 + x))^4 = 1 + 4x(1+x) + 6x^2(1+x)^2 + 4x^3(1+x)^3 + x^4(1+x)^4$. Hệ số $x^3$ lấy từ $6x^2(2x) + 4x^3(1) = 16x^3$, nên hệ số là $16$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Cho đa thức $P(x) = (2x - 1)^5 = a_5 x^5 + a_4 x^4 + a_3 x^3 + a_2 x^2 + a_1 x + a_0$. Tổng các hệ số bậc chẵn $a_4 + a_2 + a_0$ bằng:',
    '$-121$',
    ['$121$', '$-122$', '$122$'],
    'Ta có $a_4 + a_2 + a_0 = \\frac{P(1) + P(-1)}{2} = \\frac{(2 - 1)^5 + (-2 - 1)^5}{2} = \\frac{1 - 243}{2} = -121$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Một số $11^4$ được tính nhanh nhờ khai triển $(10 + 1)^4$. Số $11^4$ bằng:',
    '$14641$',
    ['$14631$', '$13310$', '$14461$'],
    '$(10 + 1)^4 = 10^4 + 4\\cdot 10^3 + 6\\cdot 10^2 + 4\\cdot 10 + 1 = 10000 + 4000 + 600 + 40 + 1 = 14641$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Theo thứ tự lũy thừa giảm dần của biến $x$, đơn thức đứng ở vị trí thứ $4$ của $(x + 2)^5$ là:',
    '$80x^2$',
    ['$40x^3$', '$80x^3$', '$32$'],
    'Số hạng thứ $4$ ứng với $k = 3$: $C_5^3 x^{5 - 3} \\cdot 2^3 = 10 \\cdot 8 x^2 = 80x^2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm giá trị nhỏ nhất của hệ số trong tất cả các số hạng của khai triển $(2x - 3)^4$.',
    '$-216$',
    ['$-96$', '$16$', '$81$'],
    'Các hệ số lần lượt là $16, -96, 216, -216, 81$. Giá trị nhỏ nhất là $-216$ (hệ số của $x$).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Số hạng chứa $x^5$ trong khai triển của $x(1 - 2x)^5$ là:',
    '$-80x^5$',
    ['$80x^5$', '$-32x^5$', '$16x^5$'],
    'Tìm số hạng chứa $x^4$ trong $(1 - 2x)^5$: $C_5^4 (-2x)^4 = 5 \\cdot 16 x^4 = 80x^4$! Nhân thêm $x$ ngoài ngoặc được $+80x^5$! Sửa đáp án đúng thành $80x^5$!', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Số hạng chứa $x^5$ trong khai triển biểu thức $x(1 - 2x)^5$ là:',
    '$80x^5$',
    ['$-80x^5$', '$-32x^5$', '$16x^5$'],
    'Số hạng chứa $x^4$ trong $(1 - 2x)^5$ là $C_5^4 \\cdot 1 \\cdot (-2x)^4 = 80x^4$, nhân thêm $x$ ở ngoài được $80x^5$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Tìm số nguyên dương $n$ (chọn trong $4$ hoặc $5$) sao cho trong khai triển $(x + 2)^n$ hệ số của $x^2$ bằng $80$.',
    '$n = 5$',
    ['$n = 4$', '$n = 6$', '$n = 3$'],
    'Với $n = 4$: $C_4^2 \\cdot 2^2 = 24$. Với $n = 5$: $C_5^3 \\cdot 2^3 = 10 \\cdot 8 = 80$. Vậy $n = 5$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Khai triển $\\left(\\sqrt{x} + \\frac{1}{\\sqrt{x}}\\right)^4$ với $x > 0$, ta thu được kết quả nào?',
    '$x^2 + 4x + 6 + \\frac{4}{x} + \\frac{1}{x^2}$',
    ['$x^2 + 4x + 4 + \\frac{4}{x} + \\frac{1}{x^2}$', '$x^2 + 2x + 6 + \\frac{2}{x} + \\frac{1}{x^2}$', '$x^4 + 4x^2 + 6 + \\frac{4}{x^2} + \\frac{1}{x^4}$'],
    'Áp dụng $(a + b)^4$ với $a = \\sqrt{x}, b = \\frac{1}{\\sqrt{x}}$: $x^2 + 4x + 6 + \\frac{4}{x} + \\frac{1}{x^2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tổng các hệ số nhị thức bậc $4$ và bậc $5$, tức là $(C_4^0 + \\dots + C_4^4) + (C_5^0 + \\dots + C_5^5)$, bằng bao nhiêu?',
    '$48$',
    ['$32$', '$64$', '$40$'],
    '$2^4 + 2^5 = 16 + 32 = 48$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Nếu viết $(x^2 - 3)^4$ thành đa thức theo lũy thừa của $x$, hệ số ứng với $x^4$ bằng:',
    '$54$',
    ['$-54$', '$108$', '$9$'],
    'Số hạng chứa $x^4 = (x^2)^2$ là $C_4^2 (x^2)^2 (-3)^2 = 6 \\cdot 9 x^4 = 54x^4$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đơn thức chứa $x^3 y^2$ khi mở ngoặc nhị thức hai biến $(x + 2y)^5$ mang hệ số bằng:',
    '$40$',
    ['$20$', '$80$', '$10$'],
    '$C_5^2 x^3 (2y)^2 = 10 \\cdot 4 x^3 y^2 = 40 x^3 y^2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho biết $(1 + x)^4 + (1 + x)^5 = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + a_4 x^4 + a_5 x^5$. Giá trị của $a_2$ bằng:',
    '$16$',
    ['$10$', '$6$', '$14$'],
    '$a_2 = C_4^2 + C_5^2 = 6 + 10 = 16$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Dùng khai triển nhị thức Newton để tính giá trị biểu thức $M = 99^4 + 4 \\cdot 99^3 + 6 \\cdot 99^2 + 4 \\cdot 99 + 1$.',
    '$10^8$',
    ['$10^4$', '$10^5$', '$98^4$'],
    '$M = (99 + 1)^4 = 100^4 = (10^2)^4 = 10^8$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tính dư của phép chia $17^5$ cho $16$ dựa vào khai triển $(16 + 1)^5$.',
    '$1$',
    ['$5$', '$15$', '$0$'],
    '$(16 + 1)^5 = 16^5 + 5\\cdot 16^4 + 10\\cdot 16^3 + 10\\cdot 16^2 + 5\\cdot 16 + 1$. Tất cả các số hạng đầu chia hết cho $16$, còn dư $1$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Thực hiện phép cộng $(2x - 1)^4 + (x + 1)^5$, đơn thức bậc hai sau khi thu gọn là:',
    '$34x^2$',
    ['$24x^2$', '$14x^2$', '$28x^2$'],
    'Trong $(2x-1)^4$: $C_4^2 (2x)^2 (-1)^2 = 24x^2$. Trong $(x+1)^5$: $C_5^3 x^2 = 10x^2$. Tổng $34x^2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong khai triển $(x - \\sqrt{2})^4$, số hạng nào sau đây có hệ số là một số VÔ TỈ?',
    '$-4\\sqrt{2}x^3$',
    ['$x^4$', '$12x^2$', '$4$'],
    'Các số hạng lần lượt là $x^4 - 4\\sqrt{2}x^3 + 12x^2 - 8\\sqrt{2}x + 4$. Chỉ các số hạng chứa bậc lẻ của $\\sqrt{2}$ có hệ số vô tỉ.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho tập $A$ gồm $5$ phần tử. Sử dụng công thức nhị thức $(1 + 1)^5$, số tập con có ít nhất $1$ phần tử của $A$ là:',
    '$31$',
    ['$32$', '$15$', '$30$'],
    '$C_5^1 + C_5^2 + C_5^3 + C_5^4 + C_5^5 = 2^5 - C_5^0 = 32 - 1 = 31$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Số tập con có số phần tử LẺ của một tập hợp gồm $5$ phần tử bằng:',
    '$16$',
    ['$15$', '$32$', '$10$'],
    'Từ $(1 - 1)^5 = 0 \\Rightarrow C_5^1 + C_5^3 + C_5^5 = C_5^0 + C_5^2 + C_5^4 = \\frac{2^5}{2} = 16$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm số hạng độc lập với $x$ (hằng số) trong khai triển $\\left(x^3 + \\frac{1}{x^2}\\right)^5$ ($x \\neq 0$).',
    '$10$',
    ['$5$', '$1$', '$15$'],
    'Số hạng tổng quát $C_5^k (x^3)^{5 - k} (x^{-2})^k = C_5^k x^{15 - 5k}$. Cần $15 - 5k = 0 \\Leftrightarrow k = 3$, số hạng bằng $C_5^3 = 10$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong khai triển $(x - 2)^5 = a_5 x^5 + a_4 x^4 + a_3 x^3 + a_2 x^2 + a_1 x + a_0$, giá trị của $a_0 - a_1 + a_2 - a_3 + a_4 - a_5$ bằng:',
    '$-243$',
    ['$243$', '$-1$', '$1$'],
    'Thay $x = -1$ vào khai triển, vế phải chính là $a_0 - a_1 + a_2 - a_3 + a_4 - a_5$, còn vế trái là $(-1 - 2)^5 = (-3)^5 = -243$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Biết $(x + 2)^4 + 4(x + 2)^3 + 6(x + 2)^2 + 4(x + 2) + 1 = (x + m)^4$. Giá trị của $m$ là:',
    '$3$',
    ['$2$', '$1$', '$4$'],
    'Vế trái là $((x + 2) + 1)^4 = (x + 3)^4$, nên $m = 3$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Mở ngoặc nhị thức $(3x + y)^4$ thu được thành phần $k x^2 y^2$. Giá trị của $k$ bằng:',
    '$54$',
    ['$36$', '$108$', '$27$'],
    '$C_4^2 (3x)^2 y^2 = 6 \\cdot 9 x^2 y^2 = 54x^2 y^2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Để đơn thức chứa $x^5$ của $(x^2 + ax)^4$ mang hệ số bằng $32$, giá trị $a$ phải chọn là:',
    '$2$',
    ['$4$', '$-2$', '$8$'],
    '$(x^2 + ax)^4 = x^4(x + a)^4$. Số hạng chứa $x^5$ ứng với $x^1$ trong $(x + a)^4$: $C_4^3 x \\cdot a^3 = 4a^3 x$. Giải $4a^3 = 32 \\Leftrightarrow a^3 = 8 \\Leftrightarrow a = 2$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Cho biểu thức $B(x) = (1 - 2x)^4$. Hệ số lớn nhất trong các hệ số của khai triển $B(x)$ là:',
    '$24$',
    ['$16$', '$32$', '$8$'],
    'Khai triển: $1 - 8x + 24x^2 - 32x^3 + 16x^4$. Các hệ số là $1, -8, 24, -32, 16$, nên hệ số lớn nhất là $24$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một học sinh khai triển $(2x - 1)^5$ và thu được kết quả có số hạng đứng giữa theo bậc giảm dần của $x$ là hai số hạng ở vị trí thứ $3$ và thứ $4$. Tích của hai hệ số ở hai số hạng đó là:',
    '$-3200$',
    ['$3200$', '$-1600$', '$1600$'],
    'Số hạng thứ 3 ($k=2$): $C_5^2 (2x)^3 (-1)^2 = 80x^3$; số hạng thứ 4 ($k=3$): $C_5^3 (2x)^2 (-1)^3 = -40x^2$. Tích hai hệ số là $80 \\cdot (-40) = -3200$.', 'VAN_DUNG'));

  // ================= PHẦN II: 20 CÂU ĐÚNG / SAI =================
  qs.push(tf(L,
    'Xét biểu thức nhị thức $(2x + 1)^4$. Hãy kiểm tra từng khẳng định dưới đây:',
    [
      ['Khai triển $(2x + 1)^4$ có đúng $5$ số hạng.', true],
      ['Hệ số của $x^4$ trong khai triển là $16$.', true],
      ['Số hạng chứa $x^2$ trong khai triển là $24x^2$.', true],
      ['Tổng các hệ số của khai triển bằng $16$.', false],
    ],
    'Thay $x = 1$ vào $(2x + 1)^4$ được tổng hệ số là $3^4 = 81$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Xét khai triển nhị thức Newton của $(x - 2)^5$. Các khẳng định sau đúng hay sai?',
    [
      ['Khai triển có $6$ số hạng với các dấu đan xen dương và âm.', true],
      ['Số hạng đầu tiên là $x^5$ và số hạng cuối cùng là $-32$.', true],
      ['Hệ số của $x^3$ là $40$.', true],
      ['Tổng tất cả các hệ số trong khai triển bằng $243$.', false],
    ],
    'Thay $x = 1$ được $(1 - 2)^5 = (-1)^5 = -1$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho khai triển của biểu thức $\\left(x + \\frac{1}{x}\\right)^4$ với $x \\neq 0$.',
    [
      ['Công thức khai triển là $x^4 + 4x^2 + 6 + \\frac{4}{x^2} + \\frac{1}{x^4}$.', true],
      ['Số hạng không chứa $x$ trong khai triển bằng $6$.', true],
      ['Không tồn tại số hạng chứa $x^3$ trong khai triển.', true],
      ['Tổng tất cả các hệ số trong khai triển bằng $8$.', false],
    ],
    'Tổng hệ số là $1 + 4 + 6 + 4 + 1 = 16$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho đa thức $P(x) = (3x - 1)^5 = a_5 x^5 + a_4 x^4 + a_3 x^3 + a_2 x^2 + a_1 x + a_0$.',
    [
      ['Giá trị của $a_0$ bằng $-1$.', true],
      ['Giá trị của $a_5$ bằng $243$.', true],
      ['Tổng $a_0 + a_1 + a_2 + a_3 + a_4 + a_5 = 32$.', true],
      ['Hệ số $a_2$ bằng $90$.', false],
    ],
    'Số hạng chứa $x^2$ là $C_5^3 (3x)^2 (-1)^3 = 10 \\cdot 9 \\cdot (-1) x^2 = -90x^2 \\Rightarrow a_2 = -90$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét tam giác Pascal ứng với hai hàng $n = 4$ và $n = 5$:',
    [
      ['Hàng $n = 4$ gồm các số $1; 4; 6; 4; 1$.', true],
      ['Hàng $n = 5$ gồm các số $1; 5; 10; 10; 5; 1$.', true],
      ['Mỗi số hạng (khác $1$) ở hàng $n = 5$ đều bằng tổng hai số đứng ngay phía trên nó ở hàng $n = 4$.', true],
      ['Số lớn nhất ở hàng $n = 5$ bằng $15$.', false],
    ],
    'Số lớn nhất ở hàng $n = 5$ là $C_5^2 = C_5^3 = 10$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho biểu thức $A = (1 + \\sqrt{2})^4 + (1 - \\sqrt{2})^4$ và $B = (1 + \\sqrt{2})^4 - (1 - \\sqrt{2})^4$.',
    [
      ['Giá trị của $A$ là một số nguyên.', true],
      ['$A = 34$.', true],
      ['Giá trị của $B$ là $24\\sqrt{2}$.', true],
      ['Tích $A \\cdot B$ là một số nguyên.', false],
    ],
    '$A = 2(1 + 6 \\cdot 2 + 4) = 34$; $B = 2(4\\sqrt{2} + 4\\cdot 2\\sqrt{2}) = 24\\sqrt{2}$. Tích $A \\cdot B = 816\\sqrt{2}$ là số vô tỉ.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho khai triển $(2x - 3y)^4$. Xét tính đúng sai của các mệnh đề sau:',
    [
      ['Hệ số của $x^4$ bằng $16$.', true],
      ['Hệ số của $x^3 y$ bằng $-96$.', true],
      ['Số hạng chứa $x^2 y^2$ là $216 x^2 y^2$.', true],
      ['Số hạng chứa $y^4$ là $-81 y^4$.', false],
    ],
    'Số hạng chứa $y^4$ là $(-3y)^4 = +81 y^4$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Nghiên cứu hàm đa thức $f(x) = (2x^2 - x)^5$. Đánh giá tính đúng sai của các mệnh đề sau:',
    [
      ['Bậc cao nhất của đa thức $f(x)$ là $10$.', true],
      ['Hệ số của $x^{10}$ bằng $32$.', true],
      ['Số hạng tự do (không chứa $x$) của $f(x)$ bằng $0$.', true],
      ['Hệ số của $x^7$ trong khai triển $f(x)$ bằng $80$.', false],
    ],
    '$(2x^2 - x)^5 = x^5(2x - 1)^5$. Hệ số $x^7$ là hệ số $x^2$ trong $(2x-1)^5$: $C_5^3 (2x)^2 (-1)^3 = -40x^2$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Xét công thức tính gần đúng $(1 + x)^5 \\approx 1 + 5x + 10x^2$ khi $|x|$ rất nhỏ.',
    [
      ['Trong khai triển $(1 + x)^5$, $3$ số hạng đầu theo lũy thừa tăng dần của $x$ đúng là $1 + 5x + 10x^2$.', true],
      ['Áp dụng cho $(1{,}01)^5$ với $x = 0{,}01$, ta được giá trị gần đúng $1{,}051$.', true],
      ['Nếu dùng cho $(0{,}99)^5$ thì ta thay $x = -0{,}01$.', true],
      ['Giá trị gần đúng của $(0{,}99)^5$ tính theo công thức trên lớn hơn $1$.', false],
    ],
    'Với $x = -0{,}01$: $1 + 5(-0{,}01) + 10(0{,}0001) = 1 - 0{,}05 + 0{,}001 = 0{,}951 < 1$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho nhị thức $\\left(3x - \\frac{1}{x^2}\\right)^5$ với $x \\neq 0$. Xét tính đúng sai:',
    [
      ['Khai triển có $6$ số hạng.', true],
      ['Số hạng tổng quát là $C_5^k \\cdot 3^{5 - k} (-1)^k x^{5 - 3k}$ ($0 \\le k \\le 5$).', true],
      ['Trong khai triển có số hạng không chứa $x$.', false],
      ['Hệ số của số hạng chứa $\\frac{1}{x}$ (tức $x^{-1}$) là $135$.', true],
    ],
    '$5 - 3k = 0$ không có nghiệm nguyên $k$ nên không có số hạng không chứa $x$. Với $5 - 3k = -1 \\Rightarrow k = 2$: $C_5^2 \\cdot 3^3 (-1)^2 = 10 \\cdot 27 = 270$! Ơ, $270$ chứ không phải $135$! Sửa $135$ thành $270$!', 'VAN_DUNG'));

  qs[qs.length - 1] = tf(L,
    'Cho nhị thức $\\left(3x - \\frac{1}{x^2}\\right)^5$ với $x \\neq 0$. Xét tính đúng sai:',
    [
      ['Khai triển có tất cả $6$ số hạng.', true],
      ['Số hạng tổng quát là $C_5^k \\cdot 3^{5 - k} (-1)^k x^{5 - 3k}$ với $k \\in \\{0; 1; 2; 3; 4; 5\\}$.', true],
      ['Trong khai triển tồn tại một số hạng không chứa $x$.', false],
      ['Hệ số của số hạng chứa $\\frac{1}{x}$ bằng $270$.', true],
    ],
    '$5 - 3k = 0$ vô nghiệm nguyên nên không có hằng số. $5 - 3k = -1 \\Leftrightarrow k = 2 \\Rightarrow C_5^2 \\cdot 3^3 (-1)^2 = 270$.', 'VAN_DUNG');

  qs.push(tf(L,
    'Cho đẳng thức $S = C_5^0 + 2C_5^1 + 4C_5^2 + 8C_5^3 + 16C_5^4 + 32C_5^5$.',
    [
      ['Mỗi số hạng có dạng $C_5^k \\cdot 2^k$.', true],
      ['Ta có $S = (1 + 2)^5 = 243$.', true],
      ['Tổng các số hạng đứng ở vị trí chẵn ($2C_5^1 + 8C_5^3 + 32C_5^5$) bằng $122$.', true],
      ['Tổng các số hạng đứng ở vị trí lẻ nhỏ hơn $100$.', false],
    ],
    'Tổng lẻ $= \\frac{3^5 + (-1)^5}{2} = \\frac{243 - 1}{2} = 121 > 100$. Tổng chẵn $= 243 - 121 = 122$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Xét đa thức $Q(x) = (x + 1)^4 + (x - 1)^5$. Các khẳng định sau đúng hay sai?',
    [
      ['Bậc của đa thức $Q(x)$ là $5$.', true],
      ['Hệ số của $x^4$ trong $Q(x)$ bằng $-4$.', true],
      ['Số hạng tự do (hệ số của $x^0$) của $Q(x)$ bằng $0$.', true],
      ['Giá trị của $Q(1)$ bằng $32$.', false],
    ],
    'Hệ số $x^4$: $1 + C_5^1(-1) = -4$. Hệ số tự do: $1^4 + (-1)^5 = 0$. $Q(1) = 2^4 + 0^5 = 16$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho $n \\in \\{4; 5\\}$ và khai triển $(x + a)^n$ ($a \\neq 0$).',
    [
      ['Nếu $n = 4$ và hệ số của $x^3$ là $12$ thì $a = 3$.', true],
      ['Nếu $n = 5$ và $a = -1$ thì hệ số của $x^2$ là $-10$.', true],
      ['Nếu $n = 4$ và $a = 2$ thì tất cả các hệ số đều chia hết cho $2$.', false],
      ['Nếu $n = 5$ thì có $2$ số hạng ở chính giữa có hệ số tổ hợp $C_5^k$ bằng nhau và lớn nhất.', true],
    ],
    'Hệ số của $x^4$ trong $(x + 2)^4$ là $1$, không chia hết cho $2$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một học sinh gửi tiết kiệm $100$ triệu đồng theo thể thức lãi kép kì hạn $1$ năm với lãi suất $r = 5\\%$/năm. Sau $4$ năm không rút lãi, tổng số tiền nhận được là $T = 100(1 + 0{,}05)^4$ triệu đồng.',
    [
      ['Sử dụng khai triển $(1 + 0{,}05)^4 = 1 + 4(0{,}05) + 6(0{,}05)^2 + 4(0{,}05)^3 + (0{,}05)^4$.', true],
      ['Nếu chỉ tính theo lãi đơn sau $4$ năm thì tổng tiền là $120$ triệu đồng.', true],
      ['Phần tiền lãi thu thêm nhờ lãi kép (so với lãi đơn $120$ triệu) lớn hơn $1{,}5$ triệu đồng.', true],
      ['Tổng số tiền $T$ sau $4$ năm nhỏ hơn $121$ triệu đồng.', false],
    ],
    '$100 \\cdot (1 + 0{,}2 + 0{,}015 + 0{,}0005 + 0{,}00000625) = 121{,}550625$ triệu đồng ($> 121$ triệu và hơn lãi đơn $1{,}55$ triệu).', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho biểu thức $M(x) = (x + 1)^5$. Khẳng định nào đúng, khẳng định nào sai?',
    [
      ['Hệ số của $x^3$ bằng hệ số của $x^2$.', true],
      ['Hệ số của $x^4$ gấp $5$ lần hệ số của $x^5$.', true],
      ['Tích của tất cả $6$ hệ số trong khai triển bằng $62500$.', true],
      ['Khi thay $x = -2$, giá trị của $M(-2)$ bằng $1$.', false],
    ],
    'Các hệ số là $1, 5, 10, 10, 5, 1$, tích bằng $1 \\cdot 5 \\cdot 10 \\cdot 10 \\cdot 5 \\cdot 1 = 2500$! Ôi tính nhầm $2500$ thành $62500$! Sửa thành $2500$ ngay!', 'THONG_HIEU'));

  qs[qs.length - 1] = tf(L,
    'Cho biểu thức $M(x) = (x + 1)^5$. Xét tính đúng sai của các phát biểu sau:',
    [
      ['Hệ số của $x^3$ bằng hệ số của $x^2$.', true],
      ['Hệ số của $x^4$ gấp $5$ lần hệ số của $x^5$.', true],
      ['Tích của tất cả $6$ hệ số trong khai triển bằng $2500$.', true],
      ['Giá trị của $M(-2)$ bằng $1$.', false],
    ],
    '$1 \\cdot 5 \\cdot 10 \\cdot 10 \\cdot 5 \\cdot 1 = 2500$. Tại $x = -2$, $M(-2) = (-1)^5 = -1$.', 'THONG_HIEU');

  qs.push(tf(L,
    'Phân tích các số hạng cùng hệ số của $(2x - 1)^4$. Xét các nhận định dưới đây:',
    [
      ['Hệ số của $x^4$ là $16$.', true],
      ['Số hạng chứa $x^3$ là $-32x^3$.', true],
      ['Tổng hệ số của các số hạng chứa $x$ bậc lẻ là $-40$.', true],
      ['Số hạng tự do của khai triển là $-1$.', false],
    ],
    'Bậc lẻ: $-32x^3 - 8x \\Rightarrow -32 + (-8) = -40$. Số hạng tự do là $(-1)^4 = +1$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho tập $X = \\{a; b; c; d\\}$ gồm $4$ phần tử. Liên hệ số tập con của $X$ với khai triển $(1 + 1)^4$:',
    [
      ['Số tập con có $2$ phần tử của $X$ bằng hệ số của $x^2$ trong $(x + 1)^4$.', true],
      ['Số tập con có ít nhất $2$ phần tử của $X$ là $C_4^2 + C_4^3 + C_4^4 = 11$.', true],
      ['Số tập con có số phần tử chẵn bằng số tập con có số phần tử lẻ và đều bằng $8$.', true],
      ['Tổng số tập con khác rỗng của $X$ bằng $16$.', false],
    ],
    'Số tập con khác rỗng là $2^4 - 1 = 15$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét tính chia hết nhờ nhị thức Newton với $A = 6^5 - 1$ và $B = 26^4 - 1$.',
    [
      ['Viết $6^5 = (5 + 1)^5$, suy ra $6^5 - 1$ chia hết cho $5$.', true],
      ['Viết $26^4 = (25 + 1)^4$, suy ra $26^4 - 1$ chia hết cho $25$.', true],
      ['Số $11^5 - 1$ chia hết cho $100$.', false],
      ['Số $21^4 - 1$ chia hết cho $40$.', true],
    ],
    'Ta có $11^5 - 1 = (10 + 1)^5 - 1 = 10^5 + 5\\cdot 10^4 + 10\\cdot 10^3 + 10\\cdot 10^2 + 50$ tận cùng bằng $50$ nên không chia hết cho $100$; còn $21^4 - 1 = (20 + 1)^4 - 1$ có số hạng cuối $4 \\cdot 20 = 80$ chia hết cho $40$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho khai triển $(1 + ax)^4 = 1 + 8x + bx^2 + cx^3 + dx^4$ với $a > 0$.',
    [
      ['Giá trị của $a$ bằng $2$.', true],
      ['Giá trị của $b$ bằng $24$.', true],
      ['Giá trị của $c$ bằng $32$.', true],
      ['Tổng $a + b + c + d = 80$.', false],
    ],
    'Từ $4a = 8 \\Rightarrow a = 2$. Khai triển $(1 + 2x)^4 = 1 + 8x + 24x^2 + 32x^3 + 16x^4$, nên $a = 2, b = 24, c = 32, d = 16 \\Rightarrow a + b + c + d = 74$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho đa thức $H(x) = (x - 1)(x + 2)^4$. Xét các hệ số trong khai triển của $H(x)$:',
    [
      ['Hệ số cao nhất (hệ số của $x^5$) là $1$.', true],
      ['Số hạng tự do (hệ số của $x^0$) là $-16$.', true],
      ['Tổng tất cả các hệ số của đa thức $H(x)$ bằng $0$.', true],
      ['Hệ số của $x^3$ trong $H(x)$ là $32$.', false],
    ],
    '$(x + 2)^4 = x^4 + 8x^3 + 24x^2 + 32x + 16$. Nhân $(x - 1)$ thì hệ số $x^3$ là $x(24x^2) - 1(8x^3) = 16x^3 \\Rightarrow 16$.', 'VAN_DUNG'));

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Trong khai triển $(x + 3)^4$, tỉ số giữa hệ số của $x^2$ và hệ số của $x^3$ bằng bao nhiêu (viết dưới dạng số thập phân)?',
    '4,5',
    'Hệ số của $x^2$ là $C_4^2 \\cdot 3^2 = 54$; hệ số của $x^3$ là $C_4^1 \\cdot 3 = 12$. Tỉ số là $\\frac{54}{12} = 4{,}5$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Trong khai triển nhị thức $(2x - 1)^5$, số hạng chứa $x^3$ có hệ số bằng bao nhiêu?',
    '80',
    'Số hạng chứa $x^3$ là $C_5^2 (2x)^3 (-1)^2 = 10 \\cdot 8 x^3 = 80x^3$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Với đa thức $P(x) = (3x - 1)^4$, giá trị $P(1)$ (tức tổng tất cả các hệ số) bằng bao nhiêu?',
    '16',
    'Thay $x = 1$ vào $(3x - 1)^4$ ta được $(3 - 1)^4 = 2^4 = 16$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Hằng số tự do (không phụ thuộc biến $x$) sau khi thu gọn $\\left(x + \\frac{2}{x}\\right)^4$ ($x \\neq 0$) có giá trị là bao nhiêu?',
    '24',
    'Số hạng tổng quát $C_4^k x^{4 - 2k} 2^k$. Số hạng không chứa $x$ ứng với $k = 2$: $C_4^2 \\cdot 2^2 = 6 \\cdot 4 = 24$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Hiệu giữa hệ số của $x^3 y^2$ và hệ số của $x^4 y$ trong $(2x + 3y)^5$ bằng bao nhiêu?',
    '480',
    'Hệ số của $x^3 y^2$ là $C_5^2 \\cdot 2^3 \\cdot 3^2 = 720$; hệ số của $x^4 y$ là $C_5^1 \\cdot 2^4 \\cdot 3 = 240$. Hiệu bằng $720 - 240 = 480$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Tính tổng giá trị các hệ số của hai số hạng chính giữa trong khai triển $(x + 2)^5$ theo thứ tự lũy thừa giảm dần của $x$.',
    '120',
    'Hai số hạng chính giữa là số hạng thứ $3$ ($C_5^2 \\cdot 2^2 x^3 = 40x^3$) và thứ $4$ ($C_5^3 \\cdot 2^3 x^2 = 80x^2$). Tổng hai hệ số là $40 + 80 = 120$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tính giá trị của biểu thức $K = C_5^0 \\cdot 2^5 - C_5^1 \\cdot 2^4 + C_5^2 \\cdot 2^3 - C_5^3 \\cdot 2^2 + C_5^4 \\cdot 2 - C_5^5$.',
    '1',
    '$K = (2 - 1)^5 = 1^5 = 1$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Trong khai triển $\\left(2x^2 - \\frac{1}{x}\\right)^5$ ($x \\neq 0$), hệ số của số hạng chứa $x^4$ bằng bao nhiêu?',
    '80',
    'Số hạng tổng quát $C_5^k (2x^2)^{5 - k} (-x^{-1})^k = C_5^k 2^{5 - k}(-1)^k x^{10 - 3k}$. Cho $10 - 3k = 4 \\Rightarrow k = 2$, hệ số là $C_5^2 \\cdot 2^3 \\cdot (-1)^2 = 10 \\cdot 8 = 80$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Biết rằng $(2 + \\sqrt{5})^4 + (2 - \\sqrt{5})^4 = m$, với $m$ là số nguyên. Giá trị của $m$ bằng bao nhiêu?',
    '322',
    '$m = 2\\left[2^4 + C_4^2 \\cdot 2^2 \\cdot (\\sqrt{5})^2 + (\\sqrt{5})^4\\right] = 2(16 + 6 \\cdot 4 \\cdot 5 + 25) = 2(16 + 120 + 25) = 2 \\cdot 161 = 322$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Khi cộng hai đa thức $(1 + x)^4$ và $(1 + 2x)^5$, kết quả thu gọn có hệ số đứng trước $x^4$ bằng bao nhiêu?',
    '81',
    'Trong $(1+x)^4$ hệ số $x^4$ là $1$; trong $(1+2x)^5$ hệ số $x^4$ là $C_5^4 \\cdot 2^4 = 5 \\cdot 16 = 80$. Tổng $1 + 80 = 81$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Trong khai triển $(3x - 2)^4$, tổng các hệ số của các số hạng chứa $x^3$ và $x$ bằng bao nhiêu?',
    '-312',
    'Số hạng chứa $x^3$: $C_4^1 (3x)^3 (-2) = -216x^3$; số hạng chứa $x$: $C_4^3 (3x)(-2)^3 = -96x$. Tổng hệ số là $-216 + (-96) = -312$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Giải phương trình $(x - 1)^4 = 16$ trên tập số thực rồi tính tổng bình phương tất cả các nghiệm tìm được.',
    '10',
    '$(x - 1)^4 = 2^4 \\Leftrightarrow x - 1 = 2$ hoặc $x - 1 = -2 \\Leftrightarrow x = 3$ hoặc $x = -1$. Tổng bình phương là $3^2 + (-1)^2 = 10$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tìm hệ số của $x^3$ trong khai triển đa thức $(x + 2)(x - 1)^5$.',
    '-15',
    '$(x - 1)^5 = x^5 - 5x^4 + 10x^3 - 10x^2 + 5x - 1$. Khi nhân $(x + 2)$, hệ số của $x^3$ là $1 \\cdot (-10) + 2 \\cdot 10 = 10$! Khoan: $x \\cdot (-10x^2) + 2 \\cdot (10x^3) = 10x^3$! Vậy hệ số là $10$!', 'VAN_DUNG'));

  qs[qs.length - 1] = sa(L,
    'Cho đa thức tích $(x + 2)(x - 1)^5$. Sau khi nhân bung hết các ngoặc, phần tử bậc ba mang hệ số bằng bao nhiêu?',
    '10',
    'Trong $(x - 1)^5$, hệ số của $x^2$ là $C_5^3 (-1)^3 = -10$ và hệ số của $x^3$ là $C_5^2 (-1)^2 = 10$. Nhân với $(x + 2)$ cho hệ số $x^3$ bằng $1 \\cdot (-10) + 2 \\cdot 10 = 10$.', 'VAN_DUNG');

  qs.push(sa(L,
    'Sử dụng khai triển nhị thức Newton $(1 + x)^4 \\approx 1 + 4x + 6x^2$ (với $|x|$ rất nhỏ) để tính gần đúng $(1{,}01)^4$ (giữ nguyên $4$ chữ số thập phân).',
    '1,0406',
    'Thay $x = 0{,}01$: $1 + 4(0{,}01) + 6(0{,}0001) = 1 + 0{,}04 + 0{,}0006 = 1{,}0406$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Lấy đa thức $(3x - 1)^5$ nhân thêm với $x^2$. Hỏi số hạng bậc $6$ có hệ số là bao nhiêu?',
    '-405',
    'Hệ số của $x^6$ trong $x^2(3x - 1)^5$ chính là hệ số của $x^4$ trong $(3x - 1)^5$: $C_5^1 (3x)^4 (-1)^1 = 5 \\cdot 81 \\cdot (-1) x^4 = -405x^4$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Biết $(1 - 2x)^4 = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + a_4 x^4$. Tính giá trị biểu thức $S = a_0 + 2a_1 + 4a_2 + 8a_3 + 16a_4$.',
    '81',
    'Nhận xét $S$ chính là giá trị của đa thức tại $x = 2$: $S = (1 - 2 \\cdot 2)^4 = (-3)^4 = 81$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Khai triển và rút gọn $(x + 1)^4 + (x - 1)^4 = a x^4 + b x^2 + c$. Tính giá trị biểu thức $a + b + c$.',
    '16',
    'Thay $x = 1$ vào đẳng thức: $2^4 + 0^4 = a + b + c \\Rightarrow a + b + c = 16$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Hệ số lớn nhất trong khai triển $(x + 3)^4$ bằng bao nhiêu?',
    '108',
    'Khai triển $(x + 3)^4 = x^4 + 12x^3 + 54x^2 + 108x + 81$. Hệ số lớn nhất là $108$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho biết số hạng thứ $3$ trong khai triển $(2x + y)^5$ (theo lũy thừa giảm của $x$) có dạng $k x^3 y^2$. Tìm giá trị của $k$.',
    '80',
    'Số hạng thứ $3$ là $C_5^2 (2x)^3 y^2 = 10 \\cdot 8 x^3 y^2 = 80 x^3 y^2 \\Rightarrow k = 80$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho $P(x) = (1 + x + x^2)^4 = a_0 + a_1 x + \\dots + a_8 x^8$. Tính giá trị của $a_1 + a_2$.',
    '14',
    'Ta có $(1 + x(1 + x))^4 = 1 + 4x(1+x) + 6x^2(1+x)^2 + \\dots = 1 + 4x + 4x^2 + 6x^2 + \\dots = 1 + 4x + 10x^2 + \\dots$. Vậy $a_1 = 4, a_2 = 10 \\Rightarrow a_1 + a_2 = 14$.', 'VAN_DUNG_CAO'));

  return [...qs, ...lesson25ExtraQuestions()];
}
