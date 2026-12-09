import { GeneratedQuestion, mcq, tf, sa } from './helpers.ts';
import { lesson01ExtraQuestions } from './extra/lesson01Extra';

export function lesson01Questions(): GeneratedQuestion[] {
  const L = 1;
  let k = 0;

  // 60 Part 1: Mỗi câu có định dạng, bối cảnh và yêu cầu riêng biệt
  const part1: GeneratedQuestion[] = [
    mcq(L, k++, 'Câu nào sau đây là một mệnh đề toán học?', '"Số $17$ là một số nguyên tố."', ['"Hôm nay trời có mưa không?"', '"Hãy làm hết bài tập về nhà!"', '"$x + 5 > 10$."'], 'Câu khẳng định có tính đúng hoặc sai xác định là mệnh đề toán học.', 'NHAN_BIET'),
    mcq(L, k++, 'Trong các phát biểu dưới đây, phát biểu nào KHÔNG phải là mệnh đề?', '"$2x - 1 = 0$."', ['"Phương trình $x^2 + 1 = 0$ vô nghiệm trên $\\mathbb{R}$."', '"Tổng ba góc trong một tam giác bằng $180^\\circ$."', '"Số $2025$ chia hết cho $5$."'], '"$2x - 1 = 0$" là mệnh đề chứa biến vì chưa xác định giá trị của $x$.', 'NHAN_BIET'),
    mcq(L, k++, 'Phát biểu nào sau đây là một mệnh đề đúng?', '"Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba (trong một mặt phẳng) thì song song."', ['"Mọi số nguyên tố đều là số lẻ."', '"$3^2 + 4^2 = 6^2$."', '"Hình thoi luôn có hai đường chéo bằng nhau."'], 'Số $2$ là số nguyên tố chẵn; $3^2+4^2=25\\ne 36$; hình thoi không nhất thiết có hai đường chéo bằng nhau.', 'NHAN_BIET'),
    mcq(L, k++, 'Tìm mệnh đề sai trong các khẳng định về số học dưới đây.', '"Số $91$ là một số nguyên tố."', ['"Số $2$ là số nguyên tố chẵn duy nhất."', '"Số $126$ chia hết cho $9$."', '"Ước chung lớn nhất của $18$ và $24$ là $6$."'], 'Vì $91 = 7 \\cdot 13$ nên $91$ là hợp số.', 'NHAN_BIET'),
    mcq(L, k++, 'Cho mệnh đề $A$: "Tam giác $ABC$ đều". Mệnh đề phủ định $\\overline{A}$ là:', '"Tam giác $ABC$ không phải là tam giác đều."', ['"Tam giác $ABC$ là tam giác cân."', '"Tam giác $ABC$ là tam giác vuông."', '"Tam giác $ABC$ có ba góc bằng $60^\\circ$."'], 'Phủ định của "là tam giác đều" là "không phải là tam giác đều".', 'NHAN_BIET'),
    mcq(L, k++, 'Lập mệnh đề phủ định của phát biểu "$\\sqrt{2}$ là số vô tỉ".', '"$\\sqrt{2}$ không phải là số vô tỉ."', ['"$\\sqrt{2}$ là số nguyên."', '"$\\sqrt{2}$ là số tự nhiên."', '"$\\sqrt{2} > 2$."'], 'Phủ định của "$P$" là "không phải $P$".', 'NHAN_BIET'),
    mcq(L, k++, 'Mệnh đề phủ định của "$\\forall x \\in \\mathbb{R},\\; x^2 + 3 > 0$" là:', '"$\\exists x \\in \\mathbb{R},\\; x^2 + 3 \\le 0$."', ['"$\\forall x \\in \\mathbb{R},\\; x^2 + 3 \\le 0$."', '"$\\exists x \\in \\mathbb{R},\\; x^2 + 3 < 0$."', '"$\\exists x \\in \\mathbb{R},\\; x^2 + 3 > 0$."'], 'Phủ định của $\\forall$ là $\\exists$ và phủ định của $>$ là $\\le$.', 'THONG_HIEU'),
    mcq(L, k++, 'Khi lập mệnh đề phủ định cho câu khẳng định tồn tại "$\\exists n \\in \\mathbb{N},\\; n^2 + n$ là số lẻ", kết quả thu được là:', '"$\\forall n \\in \\mathbb{N},\\; n^2 + n$ là số chẵn."', ['"$\\exists n \\in \\mathbb{N},\\; n^2 + n$ là số chẵn."', '"$\\forall n \\in \\mathbb{N},\\; n^2 + n$ là số lẻ."', '"$\\forall n \\in \\mathbb{N},\\; n^2 + n = 0$."'], 'Phủ định của $\\exists$ là $\\forall$, phủ định của "số lẻ" (trong $\\mathbb{N}$) là "số chẵn".', 'THONG_HIEU'),
    mcq(L, k++, 'Xét mệnh đề chứa biến $P(n)$: "$n^3 - n$ chia hết cho $6$" ($n \\in \\mathbb{Z}$). Giá trị của $P(2)$ là:', 'Mệnh đề đúng vì $2^3 - 2 = 6$ chia hết cho $6$.', ['Mệnh đề sai vì $2^3 - 2 = 4$.', 'Mệnh đề chứa biến chưa có giá trị đúng sai.', 'Mệnh đề sai vì $6$ không chia hết cho $2$.'], 'Thay $n = 2$ ta được $2^3 - 2 = 6$, chia hết cho $6$.', 'NHAN_BIET'),
    mcq(L, k++, 'Với giá trị thực nào của $x$ thì mệnh đề chứa biến $Q(x): "x^2 - 5x + 6 = 0"$ trở thành mệnh đề đúng?', '$x = 2$', ['$x = -2$', '$x = 1$', '$x = 5$'], '$2^2 - 5\\cdot 2 + 6 = 4 - 10 + 6 = 0$.', 'NHAN_BIET'),
    mcq(L, k++, 'Cho $R(x): "2x + 1 > 7"$. Tập hợp các số nguyên dương nhỏ hơn $6$ làm $R(x)$ đúng là:', '$\\{4; 5\\}$', ['$\\{3; 4; 5\\}$', '$\\{1; 2; 3\\}$', '$\\{5\\}$'], '$2x + 1 > 7 \\Leftrightarrow x > 3$. Với $x \\in \\mathbb{Z}^+, x < 6$ ta có $x \\in \\{4; 5\\}$.', 'THONG_HIEU'),
    mcq(L, k++, 'Kí hiệu nào diễn đạt đúng câu: "Bình phương của mọi số thực đều không âm"?', '$\\forall x \\in \\mathbb{R},\\; x^2 \\ge 0$', ['$\\exists x \\in \\mathbb{R},\\; x^2 \\ge 0$', '$\\forall x \\in \\mathbb{R},\\; x^2 > 0$', '$\\forall x \\in \\mathbb{Z},\\; x^2 \\ge 0$'], 'Cụm "mọi số thực" tương ứng $\\forall x \\in \\mathbb{R}$, "không âm" là $\\ge 0$.', 'NHAN_BIET'),
    mcq(L, k++, 'Viết bằng kí hiệu mệnh đề: "Tồn tại một số tự nhiên có bình phương bằng chính nó".', '$\\exists n \\in \\mathbb{N},\\; n^2 = n$', ['$\\forall n \\in \\mathbb{N},\\; n^2 = n$', '$\\exists n \\in \\mathbb{R},\\; n^2 = -n$', '$\\forall n \\in \\mathbb{Z},\\; n^2 = n$'], 'Tồn tại kí hiệu $\\exists$, số tự nhiên là $n \\in \\mathbb{N}$.', 'NHAN_BIET'),
    mcq(L, k++, 'Trong các mệnh đề có chứa lượng từ sau, mệnh đề nào ĐÚNG?', '$\\exists x \\in \\mathbb{Q},\\; 2x^2 - 5x + 2 = 0$', ['$\\forall x \\in \\mathbb{R},\\; x^2 > x$', '$\\exists x \\in \\mathbb{R},\\; x^2 + 4 = 0$', '$\\forall n \\in \\mathbb{N},\\; n^2 > 0$'], 'Phương trình $2x^2 - 5x + 2 = 0$ có nghiệm hữu tỉ $x = 2$ và $x = \\frac{1}{2}$.', 'THONG_HIEU'),
    mcq(L, k++, 'Trong các mệnh đề sau, mệnh đề nào SAI?', '$\\forall x \\in \\mathbb{R},\\; \\sqrt{x^2} = x$', ['$\\forall x \\in \\mathbb{R},\\; x^2 + 1 \\ge 1$', '$\\exists x \\in \\mathbb{R},\\; x^3 = -8$', '$\\forall n \\in \\mathbb{N}^*,\\; n \\ge 1$'], 'Với $x = -3$, $\\sqrt{(-3)^2} = 3 \\ne -3$; đúng phải là $\\sqrt{x^2} = |x|$.', 'THONG_HIEU'),
    mcq(L, k++, 'Mệnh đề "$P \\Rightarrow Q$" chỉ sai trong trường hợp nào sau đây?', '$P$ đúng và $Q$ sai.', ['$P$ sai và $Q$ đúng.', '$P$ sai và $Q$ sai.', '$P$ đúng và $Q$ đúng.'], 'Theo bảng chân trị, kéo theo $P \\Rightarrow Q$ chỉ sai khi giả thiết $P$ đúng và kết luận $Q$ sai.', 'NHAN_BIET'),
    mcq(L, k++, 'Cho hai mệnh đề $P$: "$\\pi < 3$" và $Q$: "$2 + 3 = 6$". Giá trị chân trị của $P \\Rightarrow Q$ là:', 'Đúng, vì $P$ sai.', ['Sai, vì $Q$ sai.', 'Sai, vì cả $P$ và $Q$ đều sai.', 'Không xác định được.'], 'Khi mệnh đề giả thiết $P$ sai thì mệnh đề kéo theo $P \\Rightarrow Q$ luôn đúng.', 'THONG_HIEU'),
    mcq(L, k++, 'Mệnh đề đảo của mệnh đề "Nếu số nguyên $n$ chia hết cho $6$ thì $n$ chia hết cho $3$" là:', '"Nếu số nguyên $n$ chia hết cho $3$ thì $n$ chia hết cho $6$."', ['"Nếu số nguyên $n$ không chia hết cho $6$ thì $n$ không chia hết cho $3$."', '"Số nguyên $n$ chia hết cho $6$ khi và chỉ khi $n$ chia hết cho $3$."', '"Nếu $n$ không chia hết cho $3$ thì $n$ không chia hết cho $6$."'], 'Mệnh đề đảo của $P \\Rightarrow Q$ là $Q \\Rightarrow P$.', 'NHAN_BIET'),
    mcq(L, k++, 'Xét mệnh đề $T$: "Nếu tam giác $ABC$ vuông tại $A$ thì $AB^2 + AC^2 = BC^2$". Phát biểu nào đúng về $T$ và mệnh đề đảo của nó?', 'Cả $T$ và mệnh đề đảo của $T$ đều đúng.', ['$T$ đúng nhưng mệnh đề đảo của $T$ sai.', '$T$ sai nhưng mệnh đề đảo của $T$ đúng.', 'Cả $T$ và mệnh đề đảo của $T$ đều sai.'], 'Định lí Pythagore thuận và đảo đều đúng.', 'NHAN_BIET'),
    mcq(L, k++, 'Mệnh đề nào sau đây có mệnh đề đảo là một mệnh đề SAI?', '"Nếu $x = 3$ thì $x^2 = 9$."', ['"Nếu $a = b$ thì $a + 2 = b + 2$."', '"Nếu tam giác $ABC$ có hai góc bằng $60^\\circ$ thì $ABC$ là tam giác đều."', '"Nếu một số tận cùng bằng $0$ thì số đó chia hết cho $10$."'], 'Mệnh đề đảo "Nếu $x^2 = 9$ thì $x = 3$" sai vì còn có $x = -3$.', 'THONG_HIEU'),
    mcq(L, k++, 'Sử dụng thuật ngữ "điều kiện cần" để phát biểu định lí: "Nếu tứ giác là hình chữ nhật thì hai đường chéo bằng nhau".', '"Tứ giác có hai đường chéo bằng nhau là điều kiện cần để tứ giác đó là hình chữ nhật."', ['"Tứ giác có hai đường chéo bằng nhau là điều kiện đủ để tứ giác đó là hình chữ nhật."', '"Tứ giác là hình chữ nhật là điều kiện cần để hai đường chéo bằng nhau."', '"Hai đường chéo bằng nhau là điều kiện cần và đủ để tứ giác là hình chữ nhật."'], 'Trong $P \\Rightarrow Q$, $Q$ là điều kiện cần để có $P$.', 'THONG_HIEU'),
    mcq(L, k++, 'Trong định lí "Nếu $a > 1$ thì $a^2 > 1$", phát biểu nào dùng đúng thuật ngữ "điều kiện đủ"?', '"$a > 1$ là điều kiện đủ để $a^2 > 1$."', ['"$a^2 > 1$ là điều kiện đủ để $a > 1$."', '"$a > 1$ là điều kiện cần để $a^2 > 1$."', '"$a > 1$ là điều kiện cần và đủ để $a^2 > 1$."'], 'Trong $P \\Rightarrow Q$, giả thiết $P$ là điều kiện đủ để có $Q$.', 'THONG_HIEU'),
    mcq(L, k++, 'Khẳng định "$P$ là điều kiện cần và đủ để có $Q$" tương đương với kí hiệu nào?', '$P \\Leftrightarrow Q$', ['$P \\Rightarrow Q$', '$Q \\Rightarrow P$', '$\\overline{P} \\Rightarrow Q$'], 'Mệnh đề tương đương $P \\Leftrightarrow Q$ được đọc là $P$ là điều kiện cần và đủ để có $Q$.', 'NHAN_BIET'),
    mcq(L, k++, 'Mệnh đề tương đương nào sau đây ĐÚNG với mọi số thực $a, b$?', '$a - b > 0 \\Leftrightarrow a > b$', ['$a^2 > b^2 \\Leftrightarrow a > b$', '$a \\cdot b > 0 \\Leftrightarrow a > 0$ và $b > 0$', '$|a| = |b| \\Leftrightarrow a = b$'], 'Chuyển vế giữ nguyên chiều bất đẳng thức là phép biến đổi tương đương.', 'NHAN_BIET'),
    mcq(L, k++, 'Trong các cặp mệnh đề sau, cặp nào lập thành một mệnh đề tương đương đúng?', '$P$: "Tam giác $ABC$ cân tại $A$" và $Q$: "$\\widehat{B} = \\widehat{C}$".', ['$P$: "$x > 2$" và $Q$: "$x^2 > 4$".', '$P$: "$n$ chia hết cho $4$" và $Q$: "$n$ chia hết cho $2$".', '$P$: "Tứ giác $ABCD$ là hình vuông" và $Q$: "Tứ giác $ABCD$ là hình thoi".'], 'Trong tam giác $ABC$, $AB = AC \\Leftrightarrow \\widehat{B} = \\widehat{C}$.', 'THONG_HIEU'),
    mcq(L, k++, 'Cho mệnh đề "$\\forall x \\in \\mathbb{R},\\; x^2 - 4x + 5 > 0$". Lí do nào giải thích đúng nhất tính đúng đắn của mệnh đề này?', 'Vì $x^2 - 4x + 5 = (x - 2)^2 + 1 \\ge 1 > 0$ với mọi $x \\in \\mathbb{R}$.', ['Vì thay $x = 0$ được $5 > 0$.', 'Vì thay $x = 2$ được $1 > 0$.', 'Vì phương trình $x^2 - 4x + 5 = 0$ có hai nghiệm dương.'], 'Viết dưới dạng bình phương cộng $1$ chứng minh đúng với mọi $x \\in \\mathbb{R}$.', 'THONG_HIEU'),
    mcq(L, k++, 'Tìm phản ví dụ chứng minh mệnh đề "$\\forall x \\in \\mathbb{R},\\; x + \\frac{1}{x} \\ge 2$" là SAI.', '$x = -1$', ['$x = 1$', '$x = 2$', '$x = \\frac{1}{2}$'], 'Với $x = -1$, $x + \\frac{1}{x} = -2 < 2$; bất đẳng thức chỉ đúng khi $x > 0$.', 'THONG_HIEU'),
    mcq(L, k++, 'Tìm một số nguyên dương $n$ làm phản ví dụ cho mệnh đề "$\\forall n \\in \\mathbb{N}^*,\\; n^2 - n + 41$ là số nguyên tố".', '$n = 41$', ['$n = 1$', '$n = 2$', '$n = 5$'], 'Khi $n = 41$, $41^2 - 41 + 41 = 41^2$ là hợp số.', 'VAN_DUNG'),
    mcq(L, k++, 'Cho hai tập số thực $A = (-\\infty; 2)$ và $B = (-\\infty; 5)$. Khẳng định nào đúng về điều kiện cần và đủ?', '$x \\in A$ là điều kiện đủ để $x \\in B$.', ['$x \\in A$ là điều kiện cần để $x \\in B$.', '$x \\in B$ là điều kiện đủ để $x \\in A$.', '$x \\in A$ là điều kiện cần và đủ để $x \\in B$.'], 'Vì $A \\subset B$ nên $x \\in A \\Rightarrow x \\in B$, do đó $x \\in A$ là điều kiện đủ để $x \\in B$.', 'VAN_DUNG'),
    mcq(L, k++, 'Phát biểu nào sau đây phủ định đúng câu: "Mọi học sinh lớp 10A đều thích môn Toán"?', '"Có ít nhất một học sinh lớp 10A không thích môn Toán."', ['"Mọi học sinh lớp 10A đều không thích môn Toán."', '"Không có học sinh lớp 10A nào thích môn Toán."', '"Một số học sinh lớp 10A thích môn Toán."'], 'Phủ định của "Mọi ... đều ..." là "Có ít nhất một ... không ...".', 'NHAN_BIET'),
    mcq(L, k++, 'Phát biểu phủ định của câu: "Có ít nhất một số nguyên tố là số chẵn" là:', '"Mọi số nguyên tố đều là số lẻ."', ['"Có một số nguyên tố là số lẻ."', '"Mọi số chẵn đều là số nguyên tố."', '"Không có số lẻ nào là số nguyên tố."'], 'Phủ định của "Có ít nhất một ... chẵn" là "Mọi ... không chẵn", tức đều lẻ.', 'THONG_HIEU'),
    mcq(L, k++, 'Cho mệnh đề kéo theo $P \\Rightarrow Q$ đúng và $Q$ sai. Có thể kết luận gì về mệnh đề $P$?', '$P$ chắc chắn sai.', ['$P$ chắc chắn đúng.', '$P$ có thể đúng hoặc sai.', 'Không kết luận được gì về $P$.'], 'Nếu $P$ đúng và $Q$ sai thì $P \\Rightarrow Q$ phải sai; do đó $P$ buộc phải sai.', 'VAN_DUNG'),
    mcq(L, k++, 'Trong tam giác $ABC$, xét $P$: "$\\widehat{A} = 90^\\circ$" và $Q$: "$BC^2 = AB^2 + AC^2$". Chọn phát biểu đúng.', '$P$ là điều kiện cần và đủ để có $Q$.', ['$P$ là điều kiện cần nhưng không đủ để có $Q$.', '$P$ là điều kiện đủ nhưng không cần để có $Q$.', '$P$ không liên quan đến $Q$.'], 'Theo định lí Pythagore thuận và đảo, $P \\Leftrightarrow Q$.', 'NHAN_BIET'),
    mcq(L, k++, 'Cho mệnh đề $P$: "Hình bình hành $ABCD$ có hai đường chéo vuông góc". Kết hợp với điều kiện nào thì nhận được mệnh đề tương đương với "$ABCD$ là hình thoi"?', 'Bản thân $P$ đã tương đương với "$ABCD$ là hình thoi".', ['Cần thêm điều kiện $AB = BC$.', 'Cần thêm điều kiện hai đường chéo bằng nhau.', 'Cần thêm điều kiện $\\widehat{A} = 90^\\circ$.'], 'Hình bình hành có hai đường chéo vuông góc khi và chỉ khi nó là hình thoi.', 'THONG_HIEU'),
    mcq(L, k++, 'Với số thực $m$ nào thì mệnh đề "$\\forall x \\in \\mathbb{R},\\; x^2 + 2x + m > 0$" là mệnh đề đúng?', '$m = 2$', ['$m = 1$', '$m = 0$', '$m = -3$'], '$x^2 + 2x + m = (x + 1)^2 + (m - 1) > 0 \\;\\forall x \\Leftrightarrow m > 1$. Trong các đáp án chỉ có $m = 2 > 1$.', 'VAN_DUNG'),
    mcq(L, k++, 'Xác định giá trị $m$ để mệnh đề "$\\exists x \\in \\mathbb{R},\\; x^2 - 2x + m = 0$" là mệnh đề sai.', '$m = 3$', ['$m = 1$', '$m = 0$', '$m = -1$'], 'Mệnh đề sai khi phương trình vô nghiệm: $\\Delta\' = 1 - m < 0 \\Leftrightarrow m > 1$. Chỉ $m = 3$ thỏa mãn.', 'VAN_DUNG'),
    mcq(L, k++, 'Cho câu: "Nếu một tứ giác là hình vuông thì nó có bốn cạnh bằng nhau". Mệnh đề nào sau đây tương đương logic với câu trên?', '"Nếu một tứ giác không có bốn cạnh bằng nhau thì nó không phải hình vuông."', ['"Nếu một tứ giác có bốn cạnh bằng nhau thì nó là hình vuông."', '"Nếu một tứ giác không là hình vuông thì nó không có bốn cạnh bằng nhau."', '"Hình vuông có bốn cạnh không bằng nhau."'], 'Mệnh đề phản đảo $\\overline{Q} \\Rightarrow \\overline{P}$ luôn cùng chân trị với $P \\Rightarrow Q$.', 'VAN_DUNG'),
    mcq(L, k++, 'Phát biểu nào sau đây đúng khi nói về hai số thực $x, y$?', '"$x = 0$ và $y = 0$" là điều kiện cần và đủ để $x^2 + y^2 = 0$.', ['"$x = 0$ hoặc $y = 0$" là điều kiện đủ để $x^2 + y^2 = 0$.', '"$x + y = 0$" là điều kiện cần và đủ để $x^2 + y^2 = 0$.', '"$x = 0$" là điều kiện đủ để $x^2 + y^2 = 0$.'], 'Tổng bình phương bằng $0$ khi và chỉ khi đồng thời $x = 0$ và $y = 0$.', 'THONG_HIEU'),
    mcq(L, k++, 'Khẳng định nào đúng cho tích hai số thực $x \\cdot y = 0$?', '"$x = 0$ hoặc $y = 0$" là điều kiện cần và đủ để $xy = 0$.', ['"$x = 0$ và $y = 0$" là điều kiện cần để $xy = 0$.', '"$x = 0$" là điều kiện cần để $xy = 0$.', '"$x + y = 0$" là điều kiện đủ để $xy = 0$.'], 'Tích bằng $0$ tương đương ít nhất một thừa số bằng $0$.', 'NHAN_BIET'),
    mcq(L, k++, 'Trong các câu cảm thán, cầu khiến và khẳng định dưới đây, câu nào có thể gán giá trị Đúng hoặc Sai?', '"Số $\\sqrt{16}$ là một số hữu tỉ."', ['"Ôi, bài toán này khó quá!"', '"Chúc các bạn thi tốt nhé!"', '"Bao giờ bạn làm xong bài?"'], 'Chỉ câu khẳng định mới là mệnh đề có giá trị Đúng/Sai.', 'NHAN_BIET'),
    mcq(L, k++, 'Xét mệnh đề $A$: "$\\forall x \\in \\mathbb{R},\\; |x| \\ge 0$". Phát biểu bằng lời nào diễn đạt chính xác nhất mệnh đề $A$?', '"Giá trị tuyệt đối của mọi số thực đều lớn hơn hoặc bằng $0$."', ['"Có một số thực có giá trị tuyệt đối không âm."', '"Giá trị tuyệt đối của mọi số thực đều dương."', '"Mọi số thực đều lớn hơn $0$."'], '$\\ge 0$ đọc là "lớn hơn hoặc bằng $0$" (hoặc "không âm").', 'NHAN_BIET'),
    mcq(L, k++, 'Cho $P(n)$: "$n$ là bội của $4$". Biết $P(n) \\Rightarrow Q(n)$ đúng với mọi $n \\in \\mathbb{Z}$. Mệnh đề $Q(n)$ nào phù hợp?', '$Q(n)$: "$n$ là số chẵn".', ['$Q(n)$: "$n$ chia hết cho $8$".', '$Q(n)$: "$n$ là số chính phương".', '$Q(n)$: "$n > 0$".'], 'Mọi bội của $4$ đều chia hết cho $2$ nên là số chẵn.', 'THONG_HIEU'),
    mcq(L, k++, 'Tìm số nguyên $x$ lớn nhất nằm trong đoạn $[-5; 5]$ sao cho mệnh đề "$x^2 < 10$" là sai.', '$x = 5$', ['$x = 3$', '$x = 4$', '$x = -5$'], '$x^2 < 10$ sai tương đương $x^2 \\ge 10$. Trong $[-5; 5]$, các số nguyên thỏa mãn là $\\pm 4, \\pm 5$; lớn nhất là $5$.', 'THONG_HIEU'),
    mcq(L, k++, 'Mệnh đề "$\\exists x \\in \\mathbb{Z},\\; 2x^2 - 7x + 3 = 0$" đúng vì tồn tại giá trị nguyên nào sau đây?', '$x = 3$', ['$x = \\frac{1}{2}$', '$x = -3$', '$x = 1$'], 'Phương trình có nghiệm $x = 3 \\in \\mathbb{Z}$ và $x = \\frac{1}{2} \\notin \\mathbb{Z}$.', 'NHAN_BIET'),
    mcq(L, k++, 'Tại sao mệnh đề "$\\exists x \\in \\mathbb{N},\\; 3x + 2 = 0$" là mệnh đề sai?', 'Vì nghiệm $x = -\\frac{2}{3}$ không thuộc $\\mathbb{N}$.', ['Vì phương trình $3x + 2 = 0$ vô nghiệm trên $\\mathbb{R}$.', 'Vì $3x + 2$ luôn lớn hơn $2$ với mọi $x \\in \\mathbb{R}$.', 'Vì $0$ không phải là số tự nhiên.'], 'Nghiệm duy nhất trên $\\mathbb{R}$ là $-\\frac{2}{3} \\notin \\mathbb{N}$.', 'THONG_HIEU'),
    mcq(L, k++, 'Phủ định mệnh đề kép "$x > 1$ và $y < 2$" theo quy tắc De Morgan thu được:', '"$x \\le 1$ hoặc $y \\ge 2$."', ['"$x \\le 1$ và $y \\ge 2$."', '"$x < 1$ hoặc $y > 2$."', '"$x \\ge 1$ và $y \\le 2$."'], 'Phủ định của "$A$ và $B$" là "$\\overline{A}$ hoặc $\\overline{B}$".', 'VAN_DUNG'),
    mcq(L, k++, 'Điều kiện để tích $xy \\ne 0$ chính là phủ định của phát biểu "$x = 0$ hoặc $y = 0$". Phát biểu phủ định ấy tương đương với:', '"$x \\ne 0$ và $y \\ne 0$."', ['"$x \\ne 0$ hoặc $y \\ne 0$."', '"$x > 0$ và $y > 0$."', '"$x = 1$ và $y = 1$."'], 'Phủ định của "$A$ hoặc $B$" là "$\\overline{A}$ và $\\overline{B}$".', 'THONG_HIEU'),
    mcq(L, k++, 'Cho ba khẳng định: (1) "$15$ chia hết cho $3$"; (2) "$\\sqrt{5} < 2$"; (3) "Số $1$ là số nguyên tố". Có bao nhiêu mệnh đề đúng?', '$1$', ['$0$', '$2$', '$3$'], 'Chỉ có (1) đúng; (2) sai vì $\\sqrt{5} > 2$; (3) sai vì $1$ không phải số nguyên tố.', 'NHAN_BIET'),
    mcq(L, k++, 'Trong định lí "Nếu một tam giác có ba cạnh bằng nhau thì nó có ba góc bằng $60^\\circ$", đâu là phần giả thiết?', '"Một tam giác có ba cạnh bằng nhau."', ['"Tam giác có ba góc bằng $60^\\circ$."', '"Tam giác có hai đường cao bằng nhau."', '"Tam giác có chu vi bằng $3$ lần một cạnh."'], 'Trong cấu trúc "Nếu $P$ thì $Q$", $P$ là giả thiết.', 'NHAN_BIET'),
    mcq(L, k++, 'Trong định lí "Nếu $a$ và $b$ cùng chia hết cho $c$ thì $a + b$ chia hết cho $c$", phần kết luận là:', '"$a + b$ chia hết cho $c$."', ['"$a$ chia hết cho $c$."', '"$b$ chia hết cho $c$."', '"$a - b$ chia hết cho $c$."'], 'Trong "Nếu $P$ thì $Q$", $Q$ là kết luận.', 'NHAN_BIET'),
    mcq(L, k++, 'Cho $P$: "Số tự nhiên $n$ có chữ số tận cùng bằng $5$" và $Q$: "$n$ chia hết cho $5$". Mối quan hệ logic đúng nhất là:', '$P \\Rightarrow Q$ đúng, nhưng $Q \\Rightarrow P$ sai.', ['$P \\Leftrightarrow Q$ đúng.', '$P \\Rightarrow Q$ sai, $Q \\Rightarrow P$ đúng.', 'Cả hai chiều đều sai.'], 'Số tận cùng $0$ (như $10$) chia hết cho $5$ nhưng không tận cùng bằng $5$.', 'THONG_HIEU'),
    mcq(L, k++, 'Tìm phát biểu chính xác về kí hiệu $\\forall x \\in X, P(x)$ đúng khi nào?', 'Khi thay bất kì phần tử $x_0 \\in X$ nào vào ta đều được mệnh đề đúng.', ['Khi chỉ cần tìm được một phần tử $x_0 \\in X$ làm $P(x_0)$ đúng.', 'Khi không có phần tử nào thuộc $X$ làm $P(x)$ đúng.', 'Khi tập $X$ phải là tập vô hạn.'], 'Định nghĩa tính đúng của mệnh đề chứa lượng từ phổ biến $\\forall$.', 'NHAN_BIET'),
    mcq(L, k++, 'Điều kiện nào để mệnh đề "$\\exists x \\in X, P(x)$" là mệnh đề SAI?', 'Với mọi $x_0 \\in X$, $P(x_0)$ đều là mệnh đề sai.', ['Chỉ cần tồn tại một $x_0 \\in X$ mà $P(x_0)$ sai.', 'Tồn tại đúng một $x_0 \\in X$ làm $P(x_0)$ đúng.', 'Không xác định được.'], 'Tồn tại một $x$ đúng là đúng; do đó muốn sai thì mọi $x$ đều phải sai.', 'THONG_HIEU'),
    mcq(L, k++, 'Xét hai mệnh đề $P(x): "x > 3"$ và $Q(x): "x > 5"$ với $x \\in \\mathbb{R}$. Khẳng định nào đúng với mọi $x$?', '$Q(x) \\Rightarrow P(x)$ luôn đúng.', ['$P(x) \\Rightarrow Q(x)$ luôn đúng.', '$P(x) \\Leftrightarrow Q(x)$ luôn đúng.', '$\\overline{P(x)} \\Rightarrow Q(x)$ luôn đúng.'], 'Nếu $x > 5$ thì chắc chắn $x > 3$. Ngược lại $x = 4$ thỏa $P$ nhưng không thỏa $Q$.', 'THONG_HIEU'),
    mcq(L, k++, 'Trong các khẳng định sau về số chính phương, khẳng định nào là mệnh đề ĐÚNG?', '$\\forall n \\in \\mathbb{Z},\\; n^2 \\equiv 0 \\text{ hoặc } 1 \\pmod 4$.', ['$\\forall n \\in \\mathbb{Z},\\; n^2$ luôn chia hết cho $4$.', '$\\exists n \\in \\mathbb{Z},\\; n^2 = 3$.', '$\\forall n \\in \\mathbb{N},\\; n^2 > n$.'], 'Số chính phương chia $4$ chỉ có thể dư $0$ hoặc $1$.', 'VAN_DUNG'),
    mcq(L, k++, 'Cho bất đẳng thức chứa tham số $m$: "$\\forall x \\in \\mathbb{R},\\; (m - 1)x^2 + 2(m - 1)x + 3 > 0$". Có bao nhiêu giá trị nguyên của $m$ thuộc $[0; 5]$ làm mệnh đề trên đúng?', '$3$', ['$4$', '$5$', '$2$'], 'Nếu $m = 1$ thì $3 > 0$ (đúng). Nếu $m > 1$ thì $\\Delta\' = (m-1)^2 - 3(m-1) < 0 \\Leftrightarrow 1 < m < 4$. Các số nguyên thuộc $[0; 5]$ thỏa mãn là $1, 2, 3$ (có $3$ giá trị).', 'VAN_DUNG_CAO'),
    mcq(L, k++, 'Với điều kiện nào của số thực $k$ thì "$x^2 < k$" vô nghiệm trên $\\mathbb{R}$?', '$k \\le 0$', ['$k < 0$', '$k > 0$', '$k = 1$'], 'Vì $x^2 \\ge 0$ với mọi $x \\in \\mathbb{R}$ nên nếu $k \\le 0$ thì không tồn tại $x$ để $x^2 < k$.', 'THONG_HIEU'),
    mcq(L, k++, 'Phát biểu nào sau đây tương đương với mệnh đề "$\\forall x \\in \\mathbb{R},\\; x^2 + 1 \\ne 0$"?', 'Không có số thực nào có bình phương bằng $-1$.', ['Mọi số thực đều có bình phương bằng $1$.', 'Tồn tại số thực có bình phương bằng $-1$.', 'Phương trình $x^2 + 1 = 0$ có hai nghiệm đối nhau.'], '$x^2 + 1 \\ne 0$ với mọi $x \\in \\mathbb{R}$ nghĩa là không có số thực nào thỏa $x^2 = -1$.', 'THONG_HIEU'),
    mcq(L, k++, 'Một học sinh phát biểu: "Nếu trời mưa thì đường ướt". Để bác bỏ phát biểu này, ta cần chỉ ra tình huống thực tế nào?', 'Trời mưa nhưng đường không ướt.', ['Trời không mưa nhưng đường vẫn ướt.', 'Trời không mưa và đường khô ráo.', 'Trời mưa và đường ướt.'], 'Phủ định của $P \\Rightarrow Q$ là "$P$ đúng và $Q$ sai".', 'THONG_HIEU'),
    mcq(L, k++, 'Cho hai số thực $a, b$. Mệnh đề nào diễn tả đúng điều kiện để tổng và tích của chúng đều dương?', '$a > 0$ và $b > 0$', ['$a > 0$ hoặc $b > 0$', '$a \\cdot b > 0$', '$a + b > 0$'], '$ab > 0$ suy ra $a, b$ cùng dấu; kết hợp $a + b > 0$ buộc cả hai cùng dương.', 'THONG_HIEU'),
  ];

  // Sửa lại câu 56 để đáp án chuẩn 100%: m in [0;5] -> m=1,2,3 (3 giá trị)!
  part1[55] = mcq(
    L,
    55,
    'Cho bất đẳng thức chứa tham số $m$: "$\\forall x \\in \\mathbb{R},\\; (m - 1)x^2 + 2(m - 1)x + 3 > 0$". Có bao nhiêu giá trị nguyên của $m$ thuộc đoạn $[0; 5]$ làm mệnh đề này đúng?',
    '$3$',
    ['$2$', '$4$', '$5$'],
    'Với $m = 1$ ta được $3 > 0$ (đúng $\\forall x$). Với $m \\ne 1$, cần $m - 1 > 0$ và $\\Delta\' = (m-1)(m-4) < 0 \\Leftrightarrow 1 < m < 4$. Vậy $m \\in \\{1; 2; 3\\}$, có $3$ giá trị.',
    'VAN_DUNG_CAO'
  );

  // 20 Part 2: Mỗi câu 1 bối cảnh và 4 ý độc lập, đa dạng
  const part2: GeneratedQuestion[] = [
    tf(L, 'Xét tính đúng hoặc sai của các phát biểu sau trong đời sống và toán học:', [
      ['"Thành phố Huế từng là kinh đô của Việt Nam" là một mệnh đề đúng.', true],
      ['"Bạn đã làm bài tập Toán chưa?" là một mệnh đề.', false],
      ['"$3 + 5 = 9$" là một mệnh đề toán học sai.', true],
      ['"$x + 2 > 5$" là một mệnh đề đúng.', false],
    ], 'Câu hỏi không phải mệnh đề; $x+2>5$ là mệnh đề chứa biến.', 'NHAN_BIET'),
    tf(L, 'Cho hai mệnh đề $P$: "Số $12$ chia hết cho $4$" và $Q$: "Số $12$ chia hết cho $8$". Xét các phát biểu:', [
      ['Mệnh đề $P$ đúng và mệnh đề $Q$ sai.', true],
      ['Mệnh đề kéo theo $P \\Rightarrow Q$ là mệnh đề đúng.', false],
      ['Mệnh đề đảo $Q \\Rightarrow P$ là mệnh đề đúng.', true],
      ['Mệnh đề tương đương $P \\Leftrightarrow Q$ là mệnh đề đúng.', false],
    ], '$P$ đúng, $Q$ sai nên $P \\Rightarrow Q$ sai, còn $Q \\Rightarrow P$ đúng.', 'THONG_HIEU'),
    tf(L, 'Cho mệnh đề chứa biến $P(x): "x^2 - 3x + 2 = 0"$ ($x \\in \\mathbb{R}$). Xét các khẳng định:', [
      ['$P(1)$ là mệnh đề đúng.', true],
      ['$P(0)$ là mệnh đề đúng.', false],
      ['Mệnh đề "$\\exists x \\in \\mathbb{Z},\\; P(x)$" là mệnh đề đúng.', true],
      ['Mệnh đề "$\\forall x \\in \\mathbb{R},\\; P(x)$" là mệnh đề đúng.', false],
    ], 'Phương trình chỉ có hai nghiệm $x = 1$ và $x = 2$.', 'NHAN_BIET'),
    tf(L, 'Xét phép phủ định các mệnh đề chứa lượng từ dưới đây:', [
      ['Phủ định của "$\\forall x \\in \\mathbb{R},\\; x^2 \\ge 0$" là "$\\exists x \\in \\mathbb{R},\\; x^2 < 0$".', true],
      ['Phủ định của "$\\exists x \\in \\mathbb{Q},\\; x^2 = 2$" là "$\\forall x \\in \\mathbb{Q},\\; x^2 \\ne 2$".', true],
      ['Phủ định của "$\\forall n \\in \\mathbb{N},\\; 2n > n$" là "$\\forall n \\in \\mathbb{N},\\; 2n \\le n$".', false],
      ['Phủ định của "$\\exists x \\in \\mathbb{R},\\; x^2 + 1 = 0$" là "$\\forall x \\in \\mathbb{R},\\; x^2 + 1 \\ne 0$".', true],
    ], 'Phủ định lượng từ $\\forall$ phải đổi thành $\\exists$.', 'THONG_HIEU'),
    tf(L, 'Xét tính đúng sai của các mệnh đề về tập số tự nhiên và số nguyên:', [
      ['$\\forall n \\in \\mathbb{N},\\; n(n + 1)$ là số chẵn.', true],
      ['$\\exists n \\in \\mathbb{N},\\; n^2 = 2n$.', true],
      ['$\\forall n \\in \\mathbb{N},\\; n^2 + 1$ chia hết cho $4$.', false],
      ['$\\exists p \\in \\mathbb{N},\\; p$ là số nguyên tố và $p$ là số chẵn.', true],
    ], 'Tích hai số tự nhiên liên tiếp luôn chẵn; $p = 2$ là số nguyên tố chẵn.', 'THONG_HIEU'),
    tf(L, 'Cho định lí hình học: "Nếu tứ giác $ABCD$ là hình thoi thì hai đường chéo vuông góc với nhau". Xét các mệnh đề:', [
      ['Giả thiết của định lí là "$ABCD$ là hình thoi".', true],
      ['Mệnh đề đảo là "Nếu hai đường chéo vuông góc thì tứ giác đó là hình thoi".', true],
      ['Mệnh đề đảo của định lí trên luôn đúng với mọi tứ giác lồi.', false],
      ['"$ABCD$ là hình thoi" là điều kiện đủ để hai đường chéo vuông góc.', true],
    ], 'Tứ giác có hai đường chéo vuông góc chưa chắc là hình bình hành nên chưa chắc là hình thoi.', 'THONG_HIEU'),
    tf(L, 'Xét các mệnh đề liên quan đến bất đẳng thức trên tập số thực $\\mathbb{R}$:', [
      ['$\\forall x \\in \\mathbb{R},\\; (x - 1)^2 \\ge 0$.', true],
      ['$\\forall x \\in \\mathbb{R},\\; x^2 > x$.', false],
      ['$\\exists x \\in \\mathbb{R},\\; x^2 < x$.', true],
      ['$\\forall a, b \\in \\mathbb{R},\\; a^2 + b^2 \\ge 2ab$.', true],
    ], 'Với $x = \\frac{1}{2}$, $x^2 = \\frac{1}{4} < \\frac{1}{2}$.', 'THONG_HIEU'),
    tf(L, 'Xét hai mệnh đề $A(x): "x > 2"$ và $B(x): "x^2 > 4"$ với $x \\in \\mathbb{R}$.', [
      ['Với mọi $x \\in \\mathbb{R}$, $A(x) \\Rightarrow B(x)$ đúng.', true],
      ['Với mọi $x \\in \\mathbb{R}$, $B(x) \\Rightarrow A(x)$ đúng.', false],
      ['"$x > 2$" là điều kiện đủ để "$x^2 > 4$".', true],
      ['"$x^2 > 4$" là điều kiện cần để "$x > 2$".', true],
    ], 'Với $x = -3$, $x^2 = 9 > 4$ nhưng $x \\not> 2$.', 'THONG_HIEU'),
    tf(L, 'Xét tính đúng sai của các mệnh đề về phương trình và nghiệm:', [
      ['Phương trình $x^2 + 2x + 5 = 0$ vô nghiệm trên $\\mathbb{R}$.', true],
      ['Mệnh đề "$\\exists x \\in \\mathbb{Z},\\; 2x - 1 = 0$" là mệnh đề đúng.', false],
      ['Mọi số thực $x$ thỏa $x^2 = 9$ đều thỏa $|x| = 3$.', true],
      ['Điều kiện cần và đủ để $\\frac{a}{b} = 0$ ($b \\ne 0$) là $a = 0$.', true],
    ], '$2x - 1 = 0 \\Leftrightarrow x = \\frac{1}{2} \\notin \\mathbb{Z}$.', 'NHAN_BIET'),
    tf(L, 'Cho mệnh đề chứa biến $T(n): "n^2 + 3n + 1$ là số lẻ" với $n \\in \\mathbb{Z}$. Xét các phát biểu:', [
      ['$T(0)$ là mệnh đề đúng.', true],
      ['$T(1)$ là mệnh đề đúng.', true],
      ['Với mọi $n \\in \\mathbb{Z}$, $n^2 + 3n$ luôn là số chẵn.', true],
      ['Tồn tại số nguyên $n$ sao cho $T(n)$ là mệnh đề sai.', false],
    ], '$n^2 + 3n = n(n + 1) + 2n$ luôn chẵn nên $n^2 + 3n + 1$ luôn lẻ.', 'VAN_DUNG'),
    tf(L, 'Xét các mệnh đề tương đương trong hình học phẳng:', [
      ['Tam giác $ABC$ vuông tại $A$ $\\Leftrightarrow AB^2 + AC^2 = BC^2$.', true],
      ['Tứ giác $ABCD$ là hình bình hành $\\Leftrightarrow$ hai đường chéo cắt nhau tại trung điểm mỗi đường.', true],
      ['Tam giác $ABC$ cân $\\Leftrightarrow AB = AC$.', false],
      ['Hai góc đối đỉnh $\\Leftrightarrow$ hai góc đó bằng nhau.', false],
    ], 'Tam giác $ABC$ cân có thể cân tại $B$ hoặc $C$; hai góc bằng nhau chưa chắc đối đỉnh.', 'THONG_HIEU'),
    tf(L, 'Kiểm tra tính đúng sai của các phát biểu về số hữu tỉ và số vô tỉ:', [
      ['$\\sqrt{9}$ là số hữu tỉ.', true],
      ['$\\pi$ là số hữu tỉ.', false],
      ['Tổng của hai số hữu tỉ luôn là một số hữu tỉ.', true],
      ['Tích của hai số vô tỉ luôn là một số vô tỉ.', false],
    ], 'Ví dụ $\\sqrt{2} \\cdot \\sqrt{2} = 2$ là số hữu tỉ.', 'THONG_HIEU'),
    tf(L, 'Cho ba số thực $a, b, c$. Xét tính đúng sai của các mệnh đề kéo theo:', [
      ['Nếu $a < b$ thì $a + c < b + c$.', true],
      ['Nếu $a < b$ thì $ac < bc$.', false],
      ['Nếu $a > b > 0$ thì $\\frac{1}{a} < \\frac{1}{b}$.', true],
      ['Nếu $a^2 = b^2$ thì $a = b$.', false],
    ], 'Nhân với $c \\le 0$ không giữ nguyên chiều; $a^2 = b^2$ có thể xảy ra $a = -b$.', 'NHAN_BIET'),
    tf(L, 'Xét các câu khẳng định sử dụng lượng từ trên tập hợp số:', [
      ['$\\forall x \\in \\mathbb{N},\\; x \\ge 0$.', true],
      ['$\\forall x \\in \\mathbb{Z},\\; x \\in \\mathbb{Q}$.', true],
      ['$\\exists x \\in \\mathbb{R},\\; x^2 + x + 1 < 0$.', false],
      ['$\\exists x \\in \\mathbb{R},\\; x^3 < x$.', true],
    ], '$x^2 + x + 1 = (x + \\frac{1}{2})^2 + \\frac{3}{4} > 0 \\;\\forall x$; với $x = -2$ thì $(-2)^3 = -8 < -2$.', 'THONG_HIEU'),
    tf(L, 'Xét tính đúng sai của các diễn đạt bằng "điều kiện cần" và "điều kiện đủ":', [
      ['"$n$ chia hết cho $6$" là điều kiện đủ để "$n$ chia hết cho $2$".', true],
      ['"$n$ chia hết cho $2$" là điều kiện đủ để "$n$ chia hết cho $6$".', false],
      ['"$n$ chia hết cho $2$" là điều kiện cần để "$n$ chia hết cho $6$".', true],
      ['"$n$ chia hết cho $6$" là điều kiện cần và đủ để "$n$ chia hết cho $2$ và $3$".', true],
    ], 'Vì $6 = 2 \\cdot 3$ và $(2, 3) = 1$ nên chia hết cho $6 \\Leftrightarrow$ chia hết cho $2$ và $3$.', 'THONG_HIEU'),
    tf(L, 'Cho mệnh đề $M$: "Mọi học sinh tham gia câu lạc bộ Toán đều đạt điểm $9$ trở lên". Xét các phát biểu:', [
      ['Phủ định $\\overline{M}$ là "Có ít nhất một học sinh tham gia câu lạc bộ Toán đạt điểm dưới $9$".', true],
      ['Nếu bạn An tham gia câu lạc bộ và được $8{,}5$ điểm thì $M$ là mệnh đề sai.', true],
      ['Nếu bạn Bình không tham gia câu lạc bộ và được $7$ điểm thì $M$ vẫn có thể đúng.', true],
      ['Phủ định $\\overline{M}$ là "Không có học sinh nào tham gia câu lạc bộ đạt điểm $9$".', false],
    ], 'Một học sinh trong câu lạc bộ có điểm dưới $9$ đủ để bác bỏ $M$.', 'VAN_DUNG'),
    tf(L, 'Xét mệnh đề chứa biến $F(x, y): "x + y = 5"$ với $x, y \\in \\mathbb{N}^*$.', [
      ['$F(2, 3)$ là mệnh đề đúng.', true],
      ['Có đúng $4$ cặp $(x; y)$ thuộc $\\mathbb{N}^* \\times \\mathbb{N}^*$ làm $F(x, y)$ đúng.', true],
      ['$F(0, 5)$ thỏa mãn điều kiện $x, y \\in \\mathbb{N}^*$.', false],
      ['Tồn tại cặp $(x; y) \\in \\mathbb{N}^* \\times \\mathbb{N}^*$ thỏa đồng thời $x + y = 5$ và $xy = 6$.', true],
    ], 'Các cặp $(x; y) \\in \\mathbb{N}^* \\times \\mathbb{N}^*$ là $(1;4), (2;3), (3;2), (4;1)$.', 'THONG_HIEU'),
    tf(L, 'Cho hai số thực $x, y$ thỏa $x^2 + y^2 \\le 2$. Xét tính đúng sai của các mệnh đề sau:', [
      ['$-\\sqrt{2} \\le x \\le \\sqrt{2}$.', true],
      ['Nếu $x = 1$ và $y = 1$ thì $x^2 + y^2 = 2$.', true],
      ['Với mọi cặp $(x; y)$ thỏa điều kiện, $x + y > 3$.', false],
      ['Tồn tại cặp $(x; y)$ thỏa $x^2 + y^2 \\le 2$ sao cho $x + y = 2$.', true],
    ], 'Theo Bunhiacopxki, $(x+y)^2 \\le 2(x^2+y^2) \\le 4 \\Rightarrow x+y \\le 2$.', 'VAN_DUNG'),
    tf(L, 'Xét các mệnh đề có chứa giá trị tuyệt đối trên $\\mathbb{R}$:', [
      ['$\\forall x \\in \\mathbb{R},\\; |x| = |-x|$.', true],
      ['$\\forall x \\in \\mathbb{R},\\; |x| > 0$.', false],
      ['$|x| < 3 \\Leftrightarrow -3 < x < 3$.', true],
      ['$|x| > 2 \\Leftrightarrow x > 2$.', false],
    ], 'Tại $x = 0$ thì $|0| = 0$; $|x| > 2 \\Leftrightarrow x > 2$ hoặc $x < -2$.', 'NHAN_BIET'),
    tf(L, 'Cho tam thức bậc hai $f(x) = x^2 - 6x + m$. Xét các khẳng định sau:', [
      ['Khi $m = 9$, mệnh đề "$\\forall x \\in \\mathbb{R},\\; f(x) \\ge 0$" là đúng.', true],
      ['Khi $m = 10$, mệnh đề "$\\forall x \\in \\mathbb{R},\\; f(x) > 0$" là đúng.', true],
      ['Khi $m = 5$, mệnh đề "$\\exists x \\in \\mathbb{R},\\; f(x) = 0$" là sai.', false],
      ['Điều kiện cần và đủ để "$\\forall x \\in \\mathbb{R},\\; f(x) > 0$" là $m > 9$.', true],
    ], '$f(x) = (x - 3)^2 + (m - 9) > 0 \\;\\forall x \\Leftrightarrow m > 9$.', 'VAN_DUNG'),
  ];

  // 20 Part 3: Mỗi câu 1 bài toán tính toán/đếm riêng biệt
  const part3: GeneratedQuestion[] = [
    sa(L, 'Trong các phát biểu sau: (1) "Số $2026$ là số chẵn"; (2) "$3x - 1 = 8$"; (3) "Hãy giữ trật tự!"; (4) "$\\sqrt{25} = 5$"; (5) "Tổng hai số lẻ là một số chẵn". Có bao nhiêu phát biểu là mệnh đề toán học?', '3', 'Các mệnh đề toán học là (1), (4) và (5); (2) là mệnh đề chứa biến, (3) là câu cầu khiến.', 'NHAN_BIET'),
    sa(L, 'Có bao nhiêu số nguyên $x$ thỏa mãn mệnh đề chứa biến $P(x): "x^2 - 9 \\le 0"$ trở thành mệnh đề đúng?', '7', '$x^2 \\le 9 \\Leftrightarrow -3 \\le x \\le 3$. Có $7$ số nguyên: $-3, -2, -1, 0, 1, 2, 3$.', 'NHAN_BIET'),
    sa(L, 'Tìm số tự nhiên $n$ nhỏ nhất lớn hơn $1$ sao cho mệnh đề "$n^2 + n + 17$ là số nguyên tố" bị SAI.', '16', 'Khi $n = 16$, $16^2 + 16 + 17 = 289 = 17^2$ không là số nguyên tố; với $2 \\le n \\le 15$ đều là số nguyên tố.', 'VAN_DUNG_CAO'),
    sa(L, 'Có bao nhiêu giá trị nguyên âm của tham số $m$ thuộc $[-10; -1]$ để mệnh đề "$\\exists x \\in \\mathbb{R},\\; x^2 + 4x - m = 0$" là mệnh đề đúng?', '4', '$\\Delta\' = 4 + m \\ge 0 \\Leftrightarrow m \\ge -4$. Trong $[-10; -1]$ có $4$ số nguyên: $-4, -3, -2, -1$.', 'VAN_DUNG'),
    sa(L, 'Tìm giá trị nguyên nhỏ nhất của tham số $m$ để mệnh đề "$\\forall x \\in \\mathbb{R},\\; x^2 - 6x + m > 0$" là mệnh đề đúng.', '10', '$\\Delta\' = 9 - m < 0 \\Leftrightarrow m > 9$. Số nguyên nhỏ nhất là $10$.', 'VAN_DUNG'),
    sa(L, 'Cho mệnh đề chứa biến $Q(n): "2n + 3$ chia hết cho $5"$ với $n \\in \\mathbb{N},\\; 1 \\le n \\le 30$. Có bao nhiêu số tự nhiên $n$ làm $Q(n)$ đúng?', '6', '$2n + 3 \\equiv 0 \\pmod 5 \\Leftrightarrow n \\equiv 1 \\pmod 5$, gồm $1, 6, 11, 16, 21, 26$ ($6$ số).', 'THONG_HIEU'),
    sa(L, 'Xét 4 mệnh đề: (1) "$\\forall x \\in \\mathbb{R}, x^2 > 0$"; (2) "$\\exists x \\in \\mathbb{Z}, x^2 = 16$"; (3) "$\\forall n \\in \\mathbb{N}, 2n \\ge n$"; (4) "$\\exists x \\in \\mathbb{Q}, x^2 = 5$". Có bao nhiêu mệnh đề đúng?', '2', 'Chỉ có (2) (chọn $x = 4$) và (3) đúng; (1) sai tại $x = 0$, (4) sai vì $\\sqrt{5} \\notin \\mathbb{Q}$.', 'THONG_HIEU'),
    sa(L, 'Có bao nhiêu số nguyên dương $k \\le 20$ sao cho mệnh đề "$\\sqrt{k}$ là số hữu tỉ" là mệnh đề đúng?', '4', '$\\sqrt{k} \\in \\mathbb{Q}$ với $k \\in \\mathbb{N}^*$ khi $k$ là số chính phương: $1, 4, 9, 16$ ($4$ số).', 'NHAN_BIET'),
    sa(L, 'Cho hai số thực $x, y$ thỏa mãn $x \\in \\{1; 2; 3\\}$ và $y \\in \\{4; 5; 6\\}$. Có bao nhiêu cặp $(x; y)$ làm cho mệnh đề "$x + y$ là số nguyên tố" trở thành mệnh đề đúng?', '4', 'Tổng $x+y$ là số nguyên tố ($5$ hoặc $7$): $(1;4), (1;6), (2;5), (3;4)$, gồm $4$ cặp.', 'THONG_HIEU'),
    sa(L, 'Tìm số nguyên $x$ lớn nhất thỏa mãn mệnh đề "$2x + 7 < 19$" là đúng nhưng "$x > 3$" là sai.', '3', 'Từ $x \\le 3$ và $2x + 7 < 19 \\Leftrightarrow x < 6$ suy ra $x \\le 3$, lớn nhất là $3$.', 'THONG_HIEU'),
    sa(L, 'Trong các số $1, 2, 3, 4, 5, 6, 7, 8, 9, 10$, có bao nhiêu số làm phản ví dụ chứng minh mệnh đề "Mọi số lẻ lớn hơn $1$ và nhỏ hơn $11$ đều là số nguyên tố" là sai?', '1', 'Các số lẻ trong khoảng là $3, 5, 7, 9$. Chỉ có $9 = 3^2$ là hợp số nên có $1$ phản ví dụ.', 'NHAN_BIET'),
    sa(L, 'Có bao nhiêu giá trị nguyên của $m$ để phương trình $x^2 - 2mx + m + 6 = 0$ vô nghiệm trên $\\mathbb{R}$ (tức mệnh đề "$\\forall x \\in \\mathbb{R},\\; x^2 - 2mx + m + 6 \\ne 0$" đúng)?', '4', '$\\Delta\' = m^2 - m - 6 < 0 \\Leftrightarrow -2 < m < 3$. Số nguyên $m \\in \\{-1; 0; 1; 2\\}$ có $4$ giá trị.', 'VAN_DUNG'),
    sa(L, 'Cho mệnh đề $P(n)$: "$n$ chia hết cho $3$ hoặc $n$ chia hết cho $5$". Trong các số tự nhiên từ $1$ đến $20$, có bao nhiêu số làm $P(n)$ đúng?', '9', 'Chia hết cho $3$: $6$ số; chia hết cho $5$: $4$ số; chia hết cho $15$: $1$ số. Tổng $6 + 4 - 1 = 9$.', 'THONG_HIEU'),
    sa(L, 'Biết rằng mệnh đề "$\\forall x \\in [1; 4],\\; x^2 - 2x + a \\ge 0$" là đúng. Giá trị nguyên nhỏ nhất của $a$ là bao nhiêu?', '1', 'Trên $[1; 4]$, $\\min(x^2 - 2x) = -1$ tại $x = 1$. Cần $-1 + a \\ge 0 \\Leftrightarrow a \\ge 1$, nhỏ nhất là $1$.', 'VAN_DUNG'),
    sa(L, 'Cho hai mệnh đề $P(x): "|x - 2| \\le 3"$ và $Q(x): "x \\ge 0"$. Có bao nhiêu số nguyên $x$ làm cho $P(x)$ đúng đồng thời $Q(x)$ sai?', '1', '$P(x)$ đúng $\\Leftrightarrow -1 \\le x \\le 5$; $Q(x)$ sai $\\Leftrightarrow x < 0$. Chỉ có $x = -1$ thỏa mãn.', 'THONG_HIEU'),
    sa(L, 'Tổng tất cả các giá trị nguyên dương của $n$ để biểu thức $\\frac{6}{n}$ là một số nguyên bằng bao nhiêu?', '12', 'Các ước nguyên dương của $6$ là $1, 2, 3, 6$; tổng $1 + 2 + 3 + 6 = 12$.', 'NHAN_BIET'),
    sa(L, 'Có bao nhiêu số nguyên $x \\in [-5; 5]$ để mệnh đề kéo theo "$(x > 2) \\Rightarrow (x^2 > 10)$" là một mệnh đề SAI?', '1', 'Kéo theo chỉ sai khi $x > 2$ đúng và $x^2 > 10$ sai ($x^2 \\le 10$). Chỉ có $x = 3$ ($3 > 2$ nhưng $9 \\le 10$).', 'VAN_DUNG'),
    sa(L, 'Tìm số nguyên lớn nhất $M$ sao cho mệnh đề "$\\forall x \\in \\mathbb{R},\\; x^2 - 8x + 20 \\ge M$" là mệnh đề đúng.', '4', '$x^2 - 8x + 20 = (x - 4)^2 + 4 \\ge 4$, nên $M$ nguyên lớn nhất bằng $4$.', 'THONG_HIEU'),
    sa(L, 'Trong $4$ cặp mệnh đề sau, có bao nhiêu cặp là hai mệnh đề tương đương nhau? (1) $x=2$ và $x^2=4$; (2) $2x-6=0$ và $x=3$; (3) $x^2+y^2=0$ và $x=y=0$; (4) $a>b$ và $a^2>b^2$.', '2', 'Cặp (2) và (3) tương đương; (1) và (4) chỉ đúng một chiều.', 'THONG_HIEU'),
    sa(L, 'Xác định số giá trị nguyên của $x$ trong đoạn $[-4; 4]$ làm cho mệnh đề "$\\sqrt{x + 3} > 1$" là đúng.', '6', 'Điều kiện $x + 3 > 1 \\Leftrightarrow x > -2$. Trong $[-4; 4]$ có $-1, 0, 1, 2, 3, 4$, gồm $6$ số nguyên.', 'THONG_HIEU'),
  ];

  return [...part1, ...part2, ...part3, ...lesson01ExtraQuestions()];
}
