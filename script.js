/* ==========================================================================
   NGÂN HÀNG 60 CÂU HỎI ÔN TẬP TRIẾT HỌC MÁC - LÊNIN (7 PHẦN)
   Khớp toàn bộ ID / Class của index.html và style.css
   Chạy trực tiếp offline (không cần server, không dùng ES module).
   ========================================================================== */

(function () {
  "use strict";

  const LETTERS = ["A", "B", "C", "D"];
  const STORAGE_KEY = "triet_hoc_mln_review_progress_v1";

  const TAG_META = {
    exam: { label: "⭐ CÓ THI", className: "tag-exam", priority: true },
    core: { label: "🔥 TRỌNG TÂM", className: "tag-core", priority: true },
    note: { label: "📌 *NOTE ĐỀ CƯƠNG", className: "tag-note", priority: true },
    notexam: { label: "ℹ️ MỤC II.1 (KO THI TRONG ĐỀ CƯƠNG)", className: "tag-notexam", priority: false },
    extra: { label: "📚 MỞ RỘNG (NGÂN HÀNG CH.3)", className: "tag-extra", priority: false }
  };

  const QUIZ_DATA = [
    {
      id: "p1",
      code: "PHẦN 1 • CHƯƠNG 1 (MỤC I)",
      title: "Triết học, Vấn đề cơ bản & Biện chứng – Siêu hình",
      description:
        "Nguồn gốc, khái niệm, đối tượng qua 5 thời kỳ lịch sử, hạt nhân thế giới quan, 2 mặt vấn đề cơ bản, các trường phái và 2 phương pháp tư duy đối lập.",
      notice:
        "Trọng tâm mở đầu: Nhớ kỹ 2 mặt vấn đề cơ bản, 3 hình thức CNDV, 2 phái CNDT và phân biệt Biện chứng vs Siêu hình.",
      cheatsheet: [
        "Triết học ra đời TK VIII – VI TCN tại Ấn Độ, Trung Hoa, Hy Lạp; dựa trên 2 nguồn gốc: Nhận thức (tư duy trừu tượng) & Xã hội (phân công lao động, tư hữu, giai cấp -> tính đảng).",
        "Khái niệm: Trung Hoa (Triết = Trí, truy tìm bản chất); Ấn Độ (Dar'sana = chiêm ngưỡng); Hy Lạp (Philosophia = yêu mến sự thông thái).",
        "Vấn đề cơ bản của triết học (Ăngghen): Quan hệ giữa TƯ DUY với TỒN TẠI (Vật chất & Ý thức). Mặt 1 (bản thể luận) chia CNDV vs CNDT; Mặt 2 (nhận thức luận) chia Khả tri vs Bất khả tri.",
        "CNDV phát triển theo trình tự: Chất phác -> Siêu hình -> Biện chứng. CNDT gồm Chủ quan (Berkeley) & Khách quan (Plato, Hegel). Nhị nguyên luận (Descartes) xét đến cùng thuộc CNDT.",
        "Phương pháp siêu hình: cô lập, tĩnh tại ('thấy cây không thấy rừng'). Phương pháp biện chứng: liên hệ phổ biến, vận động phát triển (3 hình thức: Tự phát -> Duy tâm -> Duy vật)."
      ],
      questions: [
        {
          id: "c1-1",
          tag: "core",
          question:
            "Triết học ra đời vào khoảng thế kỷ VIII đến thế kỷ VI trước Công nguyên tại các trung tâm văn minh lớn nào và dựa trên mấy nguồn gốc cơ bản?",
          options: [
            "Trung Quốc, Ấn Độ, Hy Lạp; dựa trên 2 nguồn gốc: nhận thức và xã hội",
            "Đức, Trung Quốc, Hy Lạp; dựa trên 2 nguồn gốc: kinh tế và văn hóa",
            "Trung Quốc, Ấn Độ, Ai Cập; dựa trên 3 nguồn gốc: tự nhiên, xã hội và tư duy",
            "Nga, Trung Quốc, Hy Lạp; dựa trên 3 nguồn gốc: tôn giáo, khoa học và thực tiễn"
          ],
          correct: 0,
          whyCorrect:
            "Triết học ra đời gần như đồng thời khoảng TK VIII – VI TCN ở phương Đông (Trung Quốc, Ấn Độ) và phương Tây (Hy Lạp cổ đại) trên cơ sở 2 nguồn gốc: nguồn gốc nhận thức (sự phát triển của tư duy trừu tượng, khái quát hóa) và nguồn gốc xã hội (phân công lao động, chế độ tư hữu, phân chia giai cấp).",
          whyWrong: {
            1: "Nước Đức là cái nôi của triết học cổ điển Đức thế kỷ XVIII–XIX, không phải cái nôi thời cổ đại; nguồn gốc triết học không phân thành kinh tế và văn hóa.",
            2: "Ai Cập cổ đại không được giáo trình xếp vào 3 trung tâm ra đời triết học điển hình; triết học chỉ có 2 nguồn gốc cơ bản (nhận thức và xã hội), không phải 3.",
            3: "Nga không phải trung tâm ra đời triết học thời cổ đại (TK VIII–VI TCN) và liệt kê 3 nguồn gốc tôn giáo, khoa học, thực tiễn là sai."
          }
        },
        {
          id: "c1-2",
          tag: "core",
          question:
            "Thuật ngữ 'Philosophia' (φιλοσοφία) ở Hy Lạp cổ đại và 'Dar'sana' ở Ấn Độ cổ đại lần lượt mang nghĩa gốc là gì?",
          options: [
            "Sự truy tìm bản chất đối tượng và Khát vọng chinh phục tự nhiên",
            "Yêu mến sự thông thái và Chiêm ngưỡng (con đường suy ngẫm đến lẽ phải)",
            "Chiêm ngưỡng vũ trụ và Yêu mến sự thông thái",
            "Khoa học siêu cảm tính và Nghệ thuật tranh luận tìm chân lý"
          ],
          correct: 1,
          whyCorrect:
            "Ở Hy Lạp cổ đại, Philosophia ghép từ philo (yêu mến) + sophia (sự thông thái) nghĩa là 'yêu mến sự thông thái'. Ở Ấn Độ, Dar'sana nghĩa gốc là 'chiêm ngưỡng', hàm ý tri thức dựa trên lý trí dẫn dắt con người tới lẽ phải.",
          whyWrong: {
            0: "'Sự truy tìm bản chất đối tượng nhận thức' là nghĩa của chữ Triết (哲) trong triết học Trung Quốc cổ đại, không phải Hy Lạp.",
            2: "Bị đảo ngược vị trí nghĩa gốc giữa Hy Lạp (Philosophia) và Ấn Độ (Dar'sana).",
            3: "'Khoa học siêu cảm tính' là nghĩa ban đầu của từ 'siêu hình' (Aristotle), còn 'nghệ thuật tranh luận tìm chân lý' là nghĩa ban đầu của từ 'biện chứng' (Socrates)."
          }
        },
        {
          id: "c1-3",
          tag: "core",
          question: "Theo Triết học Mác – Lênin, đặc trưng của tri thức triết học có tính chất nào sau đây?",
          options: [
            "Tính hệ thống, lý luận và chung nhất",
            "Tính hệ thống, thực nghiệm và cụ thể",
            "Tính kinh nghiệm, trực quan và sâu sắc",
            "Tính toàn diện, ngẫu nhiên và phổ biến"
          ],
          correct: 0,
          whyCorrect:
            "Triết học Mác – Lênin định nghĩa triết học là hệ thống quan điểm lý luận chung nhất về thế giới và vị trí con người trong thế giới đó; do vậy tri thức triết học đặc trưng bởi tính hệ thống, tính lý luận và tính chung nhất.",
          whyWrong: {
            1: "Tính thực nghiệm và cụ thể là đặc trưng của các ngành khoa học chuyên ngành (như vật lý, hóa học), không phải đặc trưng của tri thức triết học.",
            2: "Tri thức triết học có trình độ trừu tượng hóa, khái quát hóa lý luận rất cao, không dừng ở kinh nghiệm và trực quan cảm tính.",
            3: "Tri thức triết học tìm ra các quy luật phổ biến tất yếu, không mang tính 'ngẫu nhiên'."
          }
        },
        {
          id: "c1-4",
          tag: "core",
          question:
            "Trong lịch sử đối tượng của triết học, hiện tượng 'triết học trở thành nô lệ (nữ tì) của thần học, nền triết học tự nhiên bị thay bằng nền triết học kinh viện' diễn ra ở thời kỳ nào?",
          options: [
            "Thời kỳ Hy Lạp cổ đại",
            "Thời kỳ Phục hưng và cận đại",
            "Thời kỳ Trung cổ ở Tây Âu",
            "Thời kỳ Triết học cổ điển Đức"
          ],
          correct: 2,
          whyCorrect:
            "Ở Tây Âu thời Trung cổ, quyền lực của Giáo hội và hệ tư tưởng Kitô giáo bao trùm mọi mặt đời sống nên triết học mất tính độc lập, trở thành nữ tì/nô lệ của thần học (triết học kinh viện), chỉ chú giải các tín điều tôn giáo.",
          whyWrong: {
            0: "Thời Hy Lạp cổ đại là thời kỳ rực rỡ của 'nền triết học tự nhiên', bao hàm mọi tri thức và có mầm mống của hầu hết các loại thế giới quan sau này.",
            1: "Thời Phục hưng và cận đại là lúc các khoa học thực nghiệm (cơ học, toán, vật lý...) tách dần khỏi triết học và đấu tranh chống thần học trung cổ.",
            3: "Triết học cổ điển Đức (đỉnh cao ở Hegel) là nơi thể hiện lần cuối cùng tham vọng coi 'triết học là khoa học của mọi khoa học', không phải triết học kinh viện trung cổ."
          }
        },
        {
          id: "c1-5",
          tag: "core",
          question:
            "Theo Triết học Mác – Lênin, mối quan hệ giữa Triết học và Thế giới quan là gì, và loại thế giới quan nào là đỉnh cao trong lịch sử?",
          options: [
            "Triết học và thế giới quan hoàn toàn trùng khít nhau; đỉnh cao là thế giới quan khoa học tự nhiên",
            "Triết học là hạt nhân lý luận của thế giới quan; đỉnh cao là thế giới quan duy vật biện chứng",
            "Chỉ có triết học Mác – Lênin mới là thế giới quan; đỉnh cao là thế giới quan duy tâm biện chứng",
            "Triết học tách rời thế giới quan; đỉnh cao là thế giới quan tôn giáo kết hợp tri thức"
          ],
          correct: 1,
          whyCorrect:
            "Triết học là hạt nhân lý luận của thế giới quan (bản thân nó là thế giới quan, là nhân tố cốt lõi và chi phối mọi thế giới quan khác). Thế giới quan duy vật biện chứng là đỉnh cao vì dựa trên tri thức khoa học, niềm tin khoa học, lý tưởng cách mạng và hai nguyên lý phép biện chứng.",
          whyWrong: {
            0: "Triết học và thế giới quan không hoàn toàn trùng nhau (ngoài thế giới quan triết học còn có thế giới quan huyền thoại, tôn giáo, thông thường...).",
            2: "Mọi hệ thống triết học đều là hạt nhân lý luận của một loại thế giới quan nhất định chứ không riêng triết học Mác – Lênin; duy tâm biện chứng không phải đỉnh cao.",
            3: "Triết học không tách rời mà nằm trong và chi phối thế giới quan; thế giới quan tôn giáo dựa trên tín điều nên không phải đỉnh cao."
          }
        },
        {
          id: "c1-6",
          tag: "exam",
          question:
            "Theo Ph. Ăngghen, 'Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại' là vấn đề quan hệ giữa hai yếu tố nào và gồm mấy mặt?",
          options: [
            "Giữa tư duy với tồn tại (vật chất với ý thức); gồm 2 mặt: bản thể luận và nhận thức luận",
            "Giữa con người với tự nhiên; gồm 2 mặt: thực tiễn và lý luận",
            "Giữa giai cấp thống trị với giai cấp bị trị; gồm 3 mặt: kinh tế, chính trị, tư tưởng",
            "Giữa lực lượng sản xuất với quan hệ sản xuất; gồm 2 mặt: lượng và chất"
          ],
          correct: 0,
          whyCorrect:
            "Ph. Ăngghen khẳng định trong tác phẩm về Feuerbach: vấn đề cơ bản lớn của mọi triết học là quan hệ giữa tư duy với tồn tại (ý thức với vật chất), gồm 2 mặt: (1) Bản thể luận – cái nào có trước, quyết định cái nào? (2) Nhận thức luận – con người có nhận thức được thế giới hay không?",
          whyWrong: {
            1: "Quan hệ con người – tự nhiên và thực tiễn – lý luận là nội dung quan trọng nhưng không phải định nghĩa vấn đề cơ bản của mọi triết học.",
            2: "Quan hệ giai cấp là vấn đề của chủ nghĩa duy vật lịch sử, không phải vấn đề cơ bản chung của mọi trường phái triết học.",
            3: "LLSX và QHSX là quy luật của xã hội (Chương 3), còn lượng – chất là một quy luật của phép biện chứng."
          }
        },
        {
          id: "c1-7",
          tag: "core",
          question:
            "Sắp xếp các hình thức cơ bản của Chủ nghĩa duy vật theo đúng trình tự phát triển lịch sử và xác định lợi ích giai cấp mà chủ nghĩa duy vật thường gắn liền:",
          options: [
            "Duy vật siêu hình -> Duy vật chất phác -> Duy vật biện chứng; gắn với giai cấp quý tộc",
            "Duy vật chất phác -> Duy vật siêu hình -> Duy vật biện chứng; gắn với các giai cấp, lực lượng tiến bộ",
            "Duy vật tầm thường -> Duy vật chất phác -> Duy vật biện chứng; gắn với tầng lớp tăng lữ",
            "Duy vật biện chứng -> Duy vật siêu hình -> Duy vật chất phác; gắn với giai cấp địa chủ"
          ],
          correct: 1,
          whyCorrect:
            "Lịch sử chủ nghĩa duy vật phát triển qua 3 hình thức: (1) Chất phác (cổ đại) -> (2) Siêu hình (TK XV–XVIII) -> (3) Biện chứng (giữa TK XIX). Về nguồn gốc xã hội, chủ nghĩa duy vật thường gắn với lợi ích của các giai cấp, lực lượng tiến bộ, cách mạng.",
          whyWrong: {
            0: "Sai cả trình tự lịch sử (chất phác có trước siêu hình) lẫn lập trường giai cấp (quý tộc thường ủng hộ duy tâm).",
            2: "Chủ nghĩa duy vật tầm thường không phải một trong 3 hình thức cơ bản; tầng lớp tăng lữ gắn với thế giới quan tôn giáo, duy tâm.",
            3: "Đảo ngược hoàn toàn trình tự phát triển lịch sử và sai về lực lượng xã hội gắn bó."
          }
        },
        {
          id: "c1-8",
          tag: "core",
          question:
            "Khẳng định nào dưới đây phân loại ĐÚNG các trường phái Chủ nghĩa duy tâm và Nhị nguyên luận?",
          options: [
            "Berkeley thuộc duy tâm khách quan; Hegel thuộc duy tâm chủ quan; Descartes thuộc nhất nguyên duy vật",
            "Chủ nghĩa duy tâm thuộc nhị nguyên luận vì thừa nhận cả cảm giác và ý niệm",
            "Berkeley thuộc duy tâm chủ quan ('phức hợp cảm giác'); Hegel thuộc duy tâm khách quan ('ý niệm tuyệt đối'); cả CNDT và CNDV đều thuộc nhất nguyên luận, còn Descartes theo nhị nguyên luận",
            "Nguồn gốc xã hội của chủ nghĩa duy tâm là do sự phát triển mạnh mẽ của khoa học tự nhiên thực nghiệm"
          ],
          correct: 2,
          whyCorrect:
            "Berkeley coi sự vật chỉ là phức hợp cảm giác cá nhân (duy tâm chủ quan); Plato ('ý niệm') và Hegel ('ý niệm tuyệt đối') là duy tâm khách quan. Học thuyết chỉ thừa nhận 1 bản nguyên (VC hoặc YT) là nhất nguyên luận; Descartes thừa nhận cả 2 bản nguyên là nhị nguyên luận (xét đến cùng thuộc CNDT).",
          whyWrong: {
            0: "Nhầm lẫn hoàn toàn giữa Berkeley (duy tâm chủ quan) với Hegel (duy tâm khách quan), và Descartes là nhị nguyên luận chứ không phải duy vật.",
            1: "Chủ nghĩa duy tâm chỉ thừa nhận 1 bản nguyên là tinh thần/ý thức nên thuộc nhất nguyên luận, không phải nhị nguyên luận.",
            3: "Nguồn gốc xã hội của chủ nghĩa duy tâm là sự tách rời lao động trí óc với lao động chân tay và địa vị thống trị của lao động trí óc, không phải do khoa học tự nhiên."
          }
        },
        {
          id: "c1-9",
          tag: "core",
          question:
            "Trong giải quyết mặt thứ hai vấn đề cơ bản của triết học, thuật ngữ 'Gnosticism' (Khả tri luận) và 'Agnosticism' (Bất khả tri luận – điển hình là Hume, Kant) đối lập nhau ở điểm nào?",
          options: [
            "Khả tri luận khẳng định con người có thể nhận thức được bản chất sự vật; Bất khả tri luận phủ nhận khả năng hiểu được bản chất đối tượng",
            "Khả tri luận đề cao yếu tố bẩm sinh; Bất khả tri luận đề cao kinh nghiệm thực tiễn",
            "Khả tri luận cho rằng vật chất có trước; Bất khả tri luận cho rằng ý thức có trước",
            "Khả tri luận phủ nhận vai trò của khoa học; Bất khả tri luận khẳng định chân lý tuyệt đối"
          ],
          correct: 0,
          whyCorrect:
            "Mặt thứ hai trả lời câu hỏi con người có nhận thức được thế giới không: Thuyết khả tri (Gnosticism) khẳng định về nguyên tắc con người hiểu được bản chất sự vật; Thuyết bất khả tri (Agnosticism – Hume, Kant với 'vật tự nó') phủ nhận khả năng nhận thức bản chất đối tượng.",
          whyWrong: {
            1: "Khả tri luận khẳng định khả năng nhận thức dựa trên sự phù hợp giữa ý thức với sự vật, không phải đề cao yếu tố bẩm sinh.",
            2: "Việc xác định vật chất hay ý thức có trước thuộc mặt thứ nhất (bản thể luận), không phải mặt thứ hai (nhận thức luận).",
            3: "Hoàn toàn ngược nghĩa: khả tri luận tin tưởng vào nhận thức khoa học, còn bất khả tri luận và hoài nghi luận phủ nhận khả năng đạt tới chân lý khách quan."
          }
        },
        {
          id: "c1-10",
          tag: "core",
          question:
            "Khi Ph. Ăngghen nhận xét một phương pháp tư duy 'chỉ nhìn thấy cây mà không thấy rừng', chỉ thấy trạng thái tĩnh mà quên mất sự vận động, ông đang phê phán phương pháp nào và đối lập với nó là 3 hình thức lịch sử nào của phép biện chứng?",
          options: [
            "Phê phán phương pháp quy nạp; đối lập với phép biện chứng cổ đại, trung cổ và hiện đại",
            "Phê phán phương pháp siêu hình; đối lập với phép biện chứng (gồm 3 hình thức: tự phát cổ đại, duy tâm cổ điển Đức và duy vật của Mác – Lênin)",
            "Phê phán phương pháp biện chứng tự phát; đối lập với phương pháp phân tích, tổng hợp và diễn dịch",
            "Phê phán phương pháp kinh viện; đối lập với chủ nghĩa duy vật chất phác, siêu hình và biện chứng"
          ],
          correct: 1,
          whyCorrect:
            "Phương pháp siêu hình xem xét sự vật trong trạng thái cô lập, tĩnh tại, nguyên nhân biến đổi ở bên ngoài ('chỉ thấy cây mà không thấy rừng'). Đối lập với nó là phương pháp biện chứng, trải qua 3 hình thức lịch sử: Phép biện chứng tự phát (chất phác cổ đại) -> Phép biện chứng duy tâm (Kant, Hegel) -> Phép biện chứng duy vật (Mác, Ăngghen, Lênin).",
          whyWrong: {
            0: "Câu nói nổi tiếng của Ăngghen phê phán phương pháp siêu hình, không phải phương pháp quy nạp; không có hình thức 'phép biện chứng trung cổ'.",
            2: "Phân tích, tổng hợp, diễn dịch là các thao tác tư duy cụ thể, không phải 3 hình thức lịch sử của phép biện chứng.",
            3: "Chất phác – siêu hình – biện chứng là 3 hình thức của chủ nghĩa duy vật, không phải 3 hình thức của phép biện chứng."
          }
        }
      ]
    },
    {
      id: "p2",
      code: "PHẦN 2 • CHƯƠNG 1 (MỤC II)",
      title: "Triết học Mác – Lênin: Đối tượng, Chức năng, Vai trò & Tiền đề",
      description:
        "Khái niệm, đối tượng, 2 chức năng cơ bản (thống nhất hữu cơ), vai trò trong đổi mới ở Việt Nam. Kèm các câu mục II.1 (đề cương ghi 'ko thi' nhưng có trong ngân hàng trắc nghiệm Ch.1).",
      notice:
        "Lưu ý đề cương: Mục II.1 (Sự ra đời) ghi '(ko thi)' nên các câu mục này được gắn nhãn xám để bạn dễ lọc nếu muốn tập trung 100% vào phần thi chính (Mục II.2 & II.3).",
      cheatsheet: [
        "MỤC II.1 (Đề cương ghi 'ko thi', có trong ngân hàng Ch.1): Ra đời những năm 40 TK XIX khi PTSX TBCN thống trị, vô sản xuất hiện là lực lượng chính trị độc lập; kế thừa phép biện chứng Hegel + CNDV Feuerbach; 3 phát minh KHTN (Bảo toàn năng lượng, Tế bào, Tiến hóa).",
        "Đối tượng Triết học Mác – Lênin: Giải quyết MQH vật chất – ý thức trên lập trường DVBC và nghiên cứu quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy; phân biệt rõ với khoa học cụ thể (quan hệ Cái chung – Cái riêng).",
        "*NOTE ĐỀ CƯƠNG: Hai chức năng cơ bản là Thế giới quan (DVBC) và Phương pháp luận chung nhất có SỰ THỐNG NHẤT HỮU CƠ với nhau.",
        "Vai trò ở Việt Nam: Cơ sở lý luận khoa học cho công cuộc đổi mới (mở đường bằng đổi mới tư duy lý luận); giải quyết mối quan hệ cốt lõi giữa ĐỔI MỚI KINH TẾ và ĐỔI MỚI CHÍNH TRỊ; tránh 2 thái cực: xem thường (mò mẫm) và tuyệt đối hóa (giáo điều)."
      ],
      questions: [
        {
          id: "c1-11",
          tag: "notexam",
          question:
            "Vào những năm 40 của thế kỷ XIX, điều kiện kinh tế – xã hội nào khiến sự ra đời của triết học Mác trở thành một 'tất yếu lịch sử'?",
          options: [
            "Phương thức sản xuất phong kiến vẫn thống trị và giai cấp nông dân khởi nghĩa khắp châu Âu",
            "Phương thức sản xuất tư bản chủ nghĩa đã trở thành thống trị; giai cấp vô sản xuất hiện trên vũ đài lịch sử với tư cách lực lượng chính trị – xã hội độc lập đấu tranh với giai cấp tư sản",
            "Chủ nghĩa tư bản đã chuyển hẳn sang chủ nghĩa tư bản độc quyền nhà nước",
            "Tầng lớp tiểu tư sản và trí thức giành thắng lợi trong phong trào Hiến chương Anh"
          ],
          correct: 1,
          whyCorrect:
            "Giữa những năm 40 TK XIX, cách mạng công nghiệp đưa PTSX TBCN lên địa vị thống trị, làm gay gắt mâu thuẫn đối kháng vô sản – tư sản (bóc lột, nô dịch người lao động). Giai cấp vô sản xuất hiện là lực lượng chính trị – xã hội độc lập, đòi hỏi tất yếu phải có lý luận khoa học dẫn đường.",
          whyWrong: {
            0: "Ở các nước Tây Âu chủ yếu lúc bấy giờ (Anh, Pháp), PTSX tư bản chủ nghĩa đã thay thế phong kiến giữ địa vị thống trị.",
            2: "Chủ nghĩa tư bản chuyển sang giai đoạn độc quyền/đế quốc là bối cảnh cuối TK XIX – đầu TK XX (giai đoạn Lênin), không phải những năm 40 TK XIX.",
            3: "Phong trào Hiến chương ở Anh là phong trào cách mạng vô sản to lớn đầu tiên của giai cấp công nhân, không phải của tiểu tư sản."
          }
        },
        {
          id: "c1-12",
          tag: "notexam",
          question:
            "Nguồn gốc lý luận trực tiếp của triết học Mác và ý nghĩa triết học của 3 phát minh khoa học tự nhiên thế kỷ XIX (Bảo toàn & chuyển hóa năng lượng, Thuyết tế bào, Thuyết tiến hóa) là gì?",
          options: [
            "Kế thừa phép siêu hình của Hegel và duy tâm của Feuerbach; chứng minh tính bất biến của nguyên tử",
            "Kế thừa chủ nghĩa duy vật, vô thần của Feuerbach và 'hạt nhân hợp lý' trong phép biện chứng của Hegel; 3 phát minh vạch ra các hình thức vận động khác nhau trong tính thống nhất vật chất của thế giới",
            "Lắp ghép cơ học chủ nghĩa duy vật Feuerbach với toàn bộ hệ thống duy tâm của Hegel; chứng minh thế giới thống nhất ở tinh thần",
            "Kế thừa kinh tế chính trị cổ điển Pháp; 3 phát minh củng cố phương pháp tư duy siêu hình"
          ],
          correct: 1,
          whyCorrect:
            "C. Mác và Ph. Ăngghen phê phán, cải tạo và kế thừa hạt nhân hợp lý trong phép biện chứng của Hegel cùng thế giới quan duy vật vô thần của Feuerbach. Ba phát minh lớn của KHTN thế kỷ XIX cung cấp cơ sở khoa học chứng minh mối liên hệ và chuyển hóa giữa các hình thức vận động trong tính thống nhất vật chất của thế giới.",
          whyWrong: {
            0: "Hegel nổi tiếng với phép biện chứng (duy tâm), còn Feuerbach theo chủ nghĩa duy vật (siêu hình), không phải ngược lại.",
            2: "Giáo trình nhấn mạnh triết học Mác KHÔNG phải sự lắp ghép cơ học mà đã cải tạo về chất cả hai nguồn gốc trên; 3 phát minh chứng minh tính thống nhất vật chất chứ không phải tinh thần.",
            3: "Kinh tế chính trị học cổ điển là của Anh (A. Smith, D. Ricardo); 3 phát minh làm phá sản tư duy siêu hình chứ không củng cố nó."
          }
        },
        {
          id: "c1-13",
          tag: "notexam",
          question:
            "Về quá trình hình thành và thực chất cuộc cách mạng triết học của C. Mác và Ph. Ăngghen, nhận định nào sau đây là ĐÚNG?",
          options: [
            "Giai đoạn 1841–1844, Mác quá độ từ chủ nghĩa duy tâm và dân chủ cách mạng sang chủ nghĩa duy vật và chủ nghĩa cộng sản; bộ Tư bản là công trình đồ sộ về kinh tế chính trị học; hai ông đã sáng tạo ra chủ nghĩa duy vật lịch sử nhằm giải phóng giai cấp công nhân, con người và nhân loại",
            "Giai đoạn 1841–1844, Mác chuyển từ chủ nghĩa duy vật sang chủ nghĩa thực dụng; bộ Tư bản chỉ bàn về vai trò nhà nước",
            "Thực chất cuộc cách mạng triết học của Mác là xây dựng triết học trở thành 'khoa học của mọi khoa học' thay thế khoa học tự nhiên",
            "Mục đích cuối cùng của học thuyết Mác chỉ nhằm giải phóng riêng giai cấp nông dân và tầng lớp trí thức"
          ],
          correct: 0,
          whyCorrect:
            "Giai đoạn 1841–1844 đánh dấu bước chuyển dứt khoát của Mác và Ăngghen sang lập trường giai cấp công nhân, CNDV và chủ nghĩa cộng sản. Bộ Tư bản là công trình đồ sộ về KTCT học; sáng tạo ra CNDV lịch sử là nội dung chủ yếu của bước ngoặt cách mạng, hướng tới mục tiêu giải phóng giai cấp công nhân, con người và toàn nhân loại.",
          whyWrong: {
            1: "Mác chuyển từ duy tâm sang duy vật và cộng sản, không phải sang chủ nghĩa thực dụng; bộ Tư bản nghiên cứu toàn diện phương thức sản xuất TBCN (KTCT học).",
            2: "Ngược lại, triết học Mác đã đoạn tuyệt triệt để với tham vọng biến triết học thành 'khoa học của mọi khoa học'.",
            3: "Mục tiêu nhân đạo cộng sản của học thuyết Mác là giải phóng giai cấp công nhân, con người và toàn thể nhân loại khỏi mọi áp bức bóc lột."
          }
        },
        {
          id: "c1-14",
          tag: "core",
          question:
            "Theo Triết học Mác – Lênin, mối quan hệ giữa quy luật của Triết học Mác – Lênin với quy luật của các khoa học cụ thể là mối quan hệ nào?",
          options: [
            "Quan hệ giữa nguyên nhân và kết quả, trong đó triết học thay thế hoàn toàn các khoa học cụ thể",
            "Quan hệ biện chứng giữa cái chung và cái riêng: khoa học cụ thể nghiên cứu quy luật lĩnh vực riêng biệt, triết học nghiên cứu quy luật chung nhất của tự nhiên, xã hội và tư duy",
            "Quan hệ tách rời tuyệt đối vì đối tượng nghiên cứu không hề liên quan đến nhau",
            "Quan hệ giữa nội dung và hình thức, trong đó khoa học cụ thể chỉ là phần phụ thuộc của lôgích học ứng dụng"
          ],
          correct: 1,
          whyCorrect:
            "Triết học Mác – Lênin phân biệt rõ đối tượng với các khoa học cụ thể nhưng gắn bó chặt chẽ với chúng theo quan hệ biện chứng giữa Cái chung và Cái riêng: khoa học cụ thể cung cấp dữ liệu thực tiễn, còn triết học khái quát quy luật chung nhất làm thế giới quan và phương pháp luận cho khoa học cụ thể.",
          whyWrong: {
            0: "Triết học Mác – Lênin đoạn tuyệt quan niệm 'khoa học của mọi khoa học', không thay thế được các khoa học cụ thể.",
            2: "Giữa triết học và khoa học cụ thể có sự liên hệ, tác động qua lại mật thiết chứ không tách rời nhau.",
            3: "Coi khoa học cụ thể chỉ là 'lôgích học ứng dụng' phụ thuộc vào triết học là quan điểm duy tâm của Hegel, đã bị Mác phê phán."
          }
        },
        {
          id: "c1-15",
          tag: "note",
          question:
            "Hai chức năng cơ bản nhất của Triết học Mác – Lênin là gì và mối quan hệ giữa chúng được nhấn mạnh như thế nào trong đề cương?",
          options: [
            "Chức năng nhận thức và chức năng giáo dục; hai chức năng này tồn tại độc lập với nhau",
            "Chức năng dự báo và chức năng phê phán; trong đó chức năng dự báo quyết định chức năng phê phán",
            "Chức năng thế giới quan và chức năng phương pháp luận; giữa chúng có sự thống nhất hữu cơ với nhau",
            "Chức năng kinh tế và chức năng chính trị; tách biệt rõ ràng trong từng giai đoạn lịch sử"
          ],
          correct: 2,
          whyCorrect:
            "Tuy thực hiện nhiều chức năng, nhưng chức năng thế giới quan (trang bị TGQ duy vật biện chứng – 'cặp kính' triết học) và chức năng phương pháp luận (hệ thống nguyên tắc, phạm trù, quy luật chung nhất) là 2 chức năng cơ bản nhất và có sự thống nhất hữu cơ trong Triết học Mác – Lênin.",
          whyWrong: {
            0: "Nhận thức và giáo dục là các chức năng bổ trợ, không phải hai chức năng cơ bản nhất của triết học Mác – Lênin.",
            1: "Dự báo và phê phán cũng không phải hai chức năng nền tảng cơ bản nhất.",
            3: "Triết học Mác – Lênin không phân chia hai chức năng cơ bản là chức năng kinh tế và chức năng chính trị."
          }
        },
        {
          id: "c1-16",
          tag: "core",
          question:
            "Khi vận dụng vai trò phương pháp luận của Triết học Mác – Lênin vào thực tiễn và sự nghiệp đổi mới ở Việt Nam, cần lưu ý điều gì?",
          options: [
            "Triết học là 'đơn thuốc vạn năng' giải quyết trực tiếp mọi bài toán cụ thể nên chỉ cần nắm lý luận triết học là đủ",
            "Tránh cả hai thái cực: xem thường triết học (dễ mò mẫm, mất phương hướng) và tuyệt đối hóa triết học (dễ rơi vào giáo điều, máy móc); đồng thời vận dụng giải quyết mối quan hệ cốt lõi giữa đổi mới kinh tế và đổi mới chính trị",
            "Nên hòa tan triết học vào các mệnh lệnh hành chính để xử lý nhanh mọi vấn đề như tôn giáo bằng biện pháp cấm đoán",
            "Trong thế kỷ XXI, do khoa học công nghệ phát triển mạnh nên vai trò phương pháp luận của triết học Mác – Lênin dần giảm sút"
          ],
          correct: 1,
          whyCorrect:
            "Triết học Mác – Lênin mang lại giá trị định hướng chung nhất chứ không phải 'chìa khóa vạn năng'. Do đó phải kết hợp tri thức triết học với khoa học chuyên ngành và thực tiễn, tránh cả xem thường lẫn tuyệt đối hóa; ở Việt Nam giúp mở đường đổi mới tư duy và xử lý đúng mối quan hệ cốt lõi giữa đổi mới kinh tế với đổi mới chính trị.",
          whyWrong: {
            0: "Tuyệt đối hóa triết học thành 'đơn thuốc vạn năng' sẽ dẫn ngay tới sai lầm chủ nghĩa giáo điều, rập khuôn máy móc.",
            2: "Giáo trình lấy ví dụ vấn đề tôn giáo để khẳng định không thể cấm đoán duy ý chí, mà phải xóa bỏ nguồn gốc vật chất (áp bức, bất công) dựa trên lập trường duy vật.",
            3: "Ngược lại, bước vào thế kỷ XXI với cách mạng KH-CN và toàn cầu hóa, vai trò thế giới quan và phương pháp luận của triết học Mác – Lênin ngày càng tăng lên."
          }
        }
      ]
    },
    {
      id: "p3",
      code: "PHẦN 3 • CHƯƠNG 2 (MỤC I)",
      title: "Vật chất, Phương thức tồn tại, Ý thức & Quan hệ VC – YT",
      description:
        "Quan niệm vật chất trước Mác, cuộc cách mạng KHTN cuối TK XIX–đầu TK XX, định nghĩa vật chất của Lênin, vận động – đứng im, không gian – thời gian, và trọn bộ phần Ý thức (đánh dấu Có thi HK213).",
      notice:
        "Slide ghi chú rõ: '2) Ý thức (có thi HK213)'. Hãy chú ý kỹ nguồn gốc tự nhiên/xã hội, 3 mặt thống nhất của bản chất ý thức, kết cấu chiều ngang vs chiều sâu và nguyên tắc phương pháp luận!",
      cheatsheet: [
        "Quan niệm trước Mác: Thales (nước), Heraclitus (lửa), Democritos (nguyên tử/Atom – dạng hạt nhỏ nhất bất biến -> CNDV chất phác); CNDV siêu hình TK XV–XVIII đồng nhất vật chất với KHỐI LƯỢNG.",
        "CM KHTN cuối TK XIX – đầu TK XX: Tia X (Rơnghen 1895), Phóng xạ (Becquerel 1896), Điện tử (Thomson 1897 -> bác bỏ nguyên tử nhỏ nhất), Thuyết tương đối (Einstein -> không gian, thời gian, khối lượng biến đổi cùng vận động) => Phá sản CNDV siêu hình -> Lênin: thay bằng CNDV biện chứng.",
        "Định nghĩa vật chất của Lênin: 'Phạm trù triết học' (khái niệm rộng nhất) chỉ 'thực tại khách quan' (tồn tại không lệ thuộc cảm giác); chữ 'được' thay cho 'thực tại khách quan'; giải quyết cả 2 mặt VĐCB.",
        "Vận động (Ăngghen – Biện chứng của tự nhiên): MỌI SỰ THAY ĐỔI nói chung (5 hình thức: Cơ -> Lý -> Hóa -> Sinh -> Xã hội). Vận động là TUYỆT ĐỐI, đứng im là TƯƠNG ĐỐI. Không gian – thời gian là HÌNH THỨC tồn tại -> rút ra nguyên tắc LỊCH SỬ - CỤ THỂ.",
        "Ý THỨC (CÓ THI): Nguồn gốc tự nhiên (bộ óc người + TGKQ) & Xã hội (LAO ĐỘNG là quan trọng nhất + Ngôn ngữ). Bản chất: hình ảnh chủ quan của TGKQ, phản ánh sáng tạo (3 mặt: Trao đổi thông tin -> Mô hình hóa -> Hiện thực hóa). Kết cấu chiều sâu: Tự ý thức, Tiềm thức, Vô thức. VC quyết định toàn diện YT; YT tác động trở lại VC qua THỰC TIỄN."
      ],
      questions: [
        {
          id: "c2-1",
          tag: "core",
          question:
            "Khi Democritos xem 'Atom' (nguyên tử – dạng hạt nhỏ nhất, bất biến) là cơ sở đầu tiên tạo nên thế giới và các nhà duy vật thế kỷ XV–XVIII đồng nhất vật chất với khối lượng, họ lần lượt thể hiện lập trường của:",
          options: [
            "Chủ nghĩa duy vật siêu hình và Chủ nghĩa duy vật biện chứng",
            "Chủ nghĩa duy vật chất phác và Chủ nghĩa duy vật siêu hình (máy móc)",
            "Chủ nghĩa duy vật tầm thường và Chủ nghĩa duy tâm khách quan",
            "Chủ nghĩa duy tâm chủ quan và Chủ nghĩa duy vật chất phác"
          ],
          correct: 1,
          whyCorrect:
            "Democritos (Hy Lạp cổ đại) đồng nhất vật chất với một dạng vật thể cụ thể (hạt nguyên tử nhỏ nhất, bất biến) theo trực quan là đại biểu của chủ nghĩa duy vật chất phác. Còn các nhà duy vật cận đại (TK XV–XVIII) chịu ảnh hưởng cơ học cổ điển Newton nên đồng nhất vật chất với khối lượng (CNDV siêu hình, máy móc).",
          whyWrong: {
            0: "Democritos thuộc thời cổ đại (chất phác), còn đồng nhất vật chất với khối lượng là hạn chế của CNDV siêu hình chứ không phải biện chứng.",
            2: "Chủ nghĩa duy vật tầm thường (TK XVIII–XIX) là phái cho rằng 'óc tiết ra ý thức như gan tiết ra mật', không phải thuyết nguyên tử của Democritos.",
            3: "Cả Democritos và các nhà duy vật cận đại đều đứng trên lập trường duy vật (thừa nhận tồn tại khách quan của vật chất), không phải duy tâm chủ quan."
          }
        },
        {
          id: "c2-2",
          tag: "exam",
          question:
            "Phát hiện ra điện tử của J.J. Thomson (1897) cùng các phát minh tia X (1895), phóng xạ (1896), thuyết tương đối của Einstein đã dẫn tới hệ quả triết học nào và V.I. Lênin chỉ ra điều kiện thoát khỏi khủng hoảng vật lý học là gì?",
          options: [
            "Chứng minh vật chất đã bị tiêu tan thành năng lượng phi vật chất; cần chuyển sang chủ nghĩa duy tâm vật lý học",
            "Bác bỏ quan niệm nguyên tử là phần tử nhỏ nhất, làm phá sản các quan điểm duy vật siêu hình về vật chất; điều kiện tất yếu là chủ nghĩa duy vật biện chứng phải thay thế chủ nghĩa duy vật siêu hình",
            "Bổ sung tiền đề khoa học củng cố chủ nghĩa duy vật máy móc, siêu hình và khẳng định không gian, thời gian là bất biến",
            "Phủ nhận sự tồn tại khách quan của điện tử và khẳng định quy luật cơ học là tuyệt đối"
          ],
          correct: 1,
          whyCorrect:
            "Thomson phát hiện điện tử năm 1897 chứng minh nguyên tử có thể phân chia, cùng thuyết tương đối của Einstein chứng minh không gian, thời gian, khối lượng luôn biến đổi cùng vận động vật chất -> làm phá sản CNDV siêu hình. Lênin khẳng định khoa học tự nhiên sẽ vượt qua khủng hoảng với điều kiện CNDV biện chứng thay thế CNDV siêu hình.",
          whyWrong: {
            0: "Lênin phê phán gay gắt quan niệm 'vật chất tiêu tan' (như E. Mach, W. Ostwald) là 'chủ nghĩa duy tâm vật lý học' – chỉ có giới hạn nhận thức cũ mất đi chứ không phải vật chất mất đi.",
            2: "Thuyết tương đối bác bỏ không gian, thời gian tuyệt đối bất biến của Newton và làm phá sản chứ không củng cố CNDV siêu hình.",
            3: "Phủ nhận tính khách quan của điện tử là sai lầm của phái duy tâm (E. Mach), trái ngược với quan điểm của Lênin."
          }
        },
        {
          id: "c2-3",
          tag: "core",
          question:
            "Trong định nghĩa kinh điển về vật chất của V.I. Lênin: 'Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và tồn tại không lệ thuộc vào cảm giác', nhận định nào sau đây là SAI?",
          options: [
            "'Phạm trù triết học' ở đây được hiểu là khái niệm rộng nhất, không đồng nhất với các vật thể cụ thể cảm tính",
            "Chữ 'được' trong định nghĩa thay thế cho cụm từ 'thực tại khách quan'",
            "Định nghĩa này đã giải quyết triệt để cả hai mặt vấn đề cơ bản của triết học trên lập trường chủ nghĩa duy vật biện chứng",
            "Theo định nghĩa này, vật chất chính là nguyên tử và chỉ những gì mắt thường trực tiếp nhìn thấy mới là vật chất"
          ],
          correct: 3,
          whyCorrect:
            "Đáp án D SAI hoàn toàn vì định nghĩa của Lênin khắc phục triệt để sai lầm đồng nhất vật chất với vật thể cụ thể (như nguyên tử). Mọi sự vật, hiện tượng từ vi mô đến vĩ mô, dù đã biết hay chưa có dụng cụ quan sát được, miễn tồn tại khách quan bên ngoài và độc lập với ý thức thì đều là vật chất.",
          whyWrong: {
            0: "Đây là nhận định ĐÚNG: phạm trù vật chất là khái niệm rộng nhất, sản phẩm của trừu tượng hóa, khác với vật thể cụ thể.",
            1: "Đây là nhận định ĐÚNG: cấu trúc câu chỉ rõ chính 'thực tại khách quan' được đem lại trong cảm giác và được cảm giác phản ánh.",
            2: "Đây là nhận định ĐÚNG: định nghĩa khẳng định thực tại khách quan có trước cảm giác (mặt 1) và cảm giác chép lại, phản ánh được nó (mặt 2) trên lập trường CNDVBC."
          }
        },
        {
          id: "c2-4",
          tag: "core",
          question:
            "Trong tác phẩm 'Biện chứng của tự nhiên', Ph. Ăngghen định nghĩa ngắn gọn 'Vận động' là gì và phân chia thành mấy hình thức vận động cơ bản?",
          options: [
            "Là sự di chuyển vị trí trong không gian; gồm 3 hình thức: cơ học, vật lý, hóa học",
            "Là mọi sự thay đổi nói chung; gồm 5 hình thức cơ bản: cơ học, vật lý, hóa học, sinh học và xã hội",
            "Là sự tác động qua lại bên ngoài sự vật; gồm 4 hình thức: tự nhiên, xã hội, tư duy và tâm linh",
            "Là hình thức tồn tại của ý thức; gồm 5 hình thức có thể quy giản hoàn toàn về vận động cơ học"
          ],
          correct: 1,
          whyCorrect:
            "Trong 'Biện chứng của tự nhiên', Ph. Ăngghen định nghĩa vận động theo nghĩa chung nhất là mọi sự thay đổi và mọi quá trình diễn ra trong vũ trụ (kể từ thay đổi vị trí đơn giản đến tư duy), gồm 5 hình thức cơ bản từ thấp đến cao: cơ học, vật lý, hóa học, sinh học và xã hội.",
          whyWrong: {
            0: "Đồng nhất vận động chỉ với 'sự di chuyển vị trí' (vận động cơ học) là sai lầm của chủ nghĩa cơ giới siêu hình.",
            2: "Vận động của vật chất là 'tự thân vận động' (do mâu thuẫn bên trong), không phải chỉ tác động bên ngoài, và không có hình thức 'vận động tâm linh'.",
            3: "Vận động là phương thức tồn tại của vật chất; hình thức vận động cao bao hàm nhưng khác về chất và không thể quy về hình thức thấp (cơ học)."
          }
        },
        {
          id: "c2-5",
          tag: "core",
          question:
            "Theo quan điểm của chủ nghĩa duy vật biện chứng về mối quan hệ giữa vận động và đứng im, khẳng định nào là ĐÚNG?",
          options: [
            "Vận động là tương đối, đứng im là tuyệt đối",
            "Vận động là tuyệt đối, hoàn toàn không có trạng thái đứng im",
            "Vận động là tuyệt đối, đứng im là tương đối và tạm thời",
            "Cả vận động và đứng im đều mang tính tuyệt đối, vĩnh viễn"
          ],
          correct: 2,
          whyCorrect:
            "Vận động là thuộc tính cố hữu, diễn ra không ngừng ở mọi lúc mọi nơi nên là TUYỆT ĐỐI. Đứng im chỉ là trạng thái ổn định về chất (vận động trong thăng bằng) xét trong một mối quan hệ và hình thức vận động nhất định nên mang tính TƯƠNG ĐỐI, tạm thời.",
          whyWrong: {
            0: "Đảo ngược hoàn toàn bản chất: đứng im không bao giờ là tuyệt đối vì thế giới vật chất luôn biến đổi.",
            1: "Phủ nhận đứng im là sai lầm của thuyết tương đối cực đoan; đứng im tương đối là điều kiện để sự vật ổn định và con người nhận thức được sự vật.",
            3: "Nếu đứng im là tuyệt đối thì sự vật sẽ ngưng đọng vĩnh viễn, không thể chuyển hóa và phát triển."
          }
        },
        {
          id: "c2-6",
          tag: "core",
          question:
            "Chủ nghĩa duy vật biện chứng quan niệm thế nào về Không gian, Thời gian và rút ra nguyên tắc phương pháp luận nào? Đồng thời, phạm trù 'Tồn tại' dùng để chỉ điều gì?",
          options: [
            "Không gian là cái thùng rỗng bất biến; rút ra nguyên tắc toàn diện; Tồn tại chỉ cảm giác của con người",
            "Không gian và thời gian là hình thức tồn tại của vật chất vận động; rút ra nguyên tắc lịch sử – cụ thể; Tồn tại là phạm trù chỉ tính có thực của thế giới xung quanh con người",
            "Không gian và thời gian là phương thức tồn tại của vật chất; rút ra nguyên tắc phát triển; Tồn tại chỉ thế giới tinh thần",
            "Không gian và thời gian mang tính chủ quan do con người quy định; rút ra nguyên tắc thực tiễn; Tồn tại chỉ quy luật tự nhiên"
          ],
          correct: 1,
          whyCorrect:
            "CNDVBC khẳng định: Vận động là PHƯƠNG THỨC tồn tại, còn Không gian và Thời gian là HÌNH THỨC tồn tại khách quan gắn liền với vật chất vận động -> đòi hỏi quán triệt nguyên tắc LỊCH SỬ – CỤ THỂ. Phạm trù 'Tồn tại' chỉ tính có thực của thế giới xung quanh (là tiền đề cho tính thống nhất vật chất của thế giới).",
          whyWrong: {
            0: "Coi không gian là 'cái thùng rỗng bất biến' là quan điểm siêu hình của Newton đã bị thuyết tương đối bác bỏ; coi tồn tại là cảm giác là duy tâm chủ quan.",
            2: "Chú ý bẫy trắc nghiệm rất hay gặp: Vận động mới là 'phương thức tồn tại', còn Không gian và Thời gian là 'hình thức tồn tại' của vật chất.",
            3: "Coi không gian, thời gian là hình thức trực quan tiên nghiệm/chủ quan là sai lầm duy tâm của Kant và E. Mach."
          }
        },
        {
          id: "c2-7",
          tag: "exam",
          question:
            "Theo chủ nghĩa duy vật biện chứng, nguồn gốc tự nhiên và yếu tố quan trọng nhất, trực tiếp nhất trong nguồn gốc xã hội quyết định sự ra đời của ý thức là gì?",
          options: [
            "Nguồn gốc tự nhiên: mọi dạng vật chất vô sinh; Yếu tố xã hội quan trọng nhất: văn hóa",
            "Nguồn gốc tự nhiên: bộ óc người và thế giới khách quan tác động (phản ánh); Yếu tố xã hội quan trọng nhất: lao động",
            "Nguồn gốc tự nhiên: phản xạ không điều kiện của động vật; Yếu tố xã hội quan trọng nhất: ngôn ngữ",
            "Nguồn gốc tự nhiên: linh hồn bẩm sinh trong não; Yếu tố xã hội quan trọng nhất: giao tiếp tôn giáo"
          ],
          correct: 1,
          whyCorrect:
            "Nguồn gốc tự nhiên (điều kiện cần) gồm bộ óc người hoạt động bình thường (cơ quan vật chất tinh vi nhất) và thế giới khách quan tác động vào bộ óc tạo nên sự phản ánh. Nguồn gốc xã hội (điều kiện đủ) gồm lao động và ngôn ngữ, trong đó LAO ĐỘNG là yếu tố trực tiếp và quan trọng nhất quyết định sự hình thành ý thức và làm nảy sinh ngôn ngữ.",
          whyWrong: {
            0: "Vật chất vô sinh chỉ có phản ánh vật lý – hóa học thụ động, không thể sinh ra ý thức; văn hóa là sản phẩm ra đời sau lao động.",
            2: "Tâm lý/phản xạ động vật chưa phải là ý thức; giữa lao động và ngôn ngữ thì lao động có trước và giữ vai trò quyết định nhất ('Trước hết là lao động; sau lao động và đồng thời với lao động là ngôn ngữ' – Ăngghen).",
            3: "Quan niệm linh hồn bẩm sinh thuộc chủ nghĩa duy tâm, trái với lập trường duy vật biện chứng."
          }
        },
        {
          id: "c2-8",
          tag: "exam",
          question:
            "Theo Triết học Mác – Lênin, bản chất của ý thức là gì và quá trình phản ánh ý thức thống nhất ba mặt theo đúng trình tự nào?",
          options: [
            "Ý thức là bản thân sự vật vật chất trong não; trình tự: Hiện thực hóa mô hình -> Trao đổi thông tin -> Mô hình hóa",
            "Ý thức là sự phản ánh thụ động như soi gương; trình tự: Mô hình hóa -> Trao đổi thông tin -> Hiện thực hóa",
            "Ý thức không phải là sự vật mà là hình ảnh chủ quan của thế giới khách quan, phản ánh tích cực sáng tạo; trình tự: Trao đổi thông tin -> Mô hình hóa đối tượng -> Hiện thực hóa mô hình",
            "Ý thức là thực thể tinh thần tồn tại độc lập với bộ óc; trình tự: Trao đổi thông tin -> Hiện thực hóa -> Mô hình hóa"
          ],
          correct: 2,
          whyCorrect:
            "Bản chất của ý thức là hình ảnh chủ quan của thế giới khách quan (nội dung khách quan, hình thức chủ quan), là quá trình phản ánh tích cực, sáng tạo của óc người. Sự phản ánh này thống nhất 3 mặt theo đúng logic: (1) Trao đổi thông tin hai chiều có chọn lọc -> (2) Mô hình hóa đối tượng trong tư duy -> (3) Hiện thực hóa mô hình từ tư duy ra hiện thực qua thực tiễn.",
          whyWrong: {
            0: "Đồng nhất ý thức với bản thân sự vật vật chất là sai lầm của chủ nghĩa duy vật siêu hình tầm thường; sai trình tự 3 mặt.",
            1: "Coi ý thức phản ánh thụ động như soi gương bỏ qua đặc trưng bản chất nhất của ý thức là tính sáng tạo; sai trình tự.",
            3: "Coi ý thức độc lập với bộ óc là quan điểm duy tâm; không thể hiện thực hóa trước khi mô hình hóa trong tư duy."
          }
        },
        {
          id: "c2-9",
          tag: "exam",
          question:
            "Khi xem xét ý thức theo chiều sâu của thế giới nội tâm con người (các cấp độ của ý thức) thì ý thức gồm những yếu tố nào? Và nhận định nào đúng về 'trí tuệ nhân tạo' (AI / người máy thông minh)?",
          options: [
            "Gồm tri thức, tình cảm và ý chí; Trí tuệ nhân tạo có ý thức hoàn toàn giống con người",
            "Gồm tự ý thức, tiềm thức và vô thức; Trí tuệ nhân tạo thực chất chỉ là quá trình vật lý được con người lập trình, không có ý thức xã hội như bộ óc người",
            "Gồm vô thức, cái siêu ngã và ý chí; Trí tuệ nhân tạo sẽ thay thế hoàn toàn bản chất xã hội của con người",
            "Gồm tri thức, niềm tin và trí tuệ nhân tạo; Máy móc có thể tự sáng tạo hiện thực tinh thần độc lập"
          ],
          correct: 1,
          whyCorrect:
            "Phân chia theo chiều sâu thế giới nội tâm gồm 3 cấp độ: TỰ Ý THỨC, TIỀM THỨC và VÔ THỨC (còn chiều ngang/các lớp cấu trúc mới gồm tri thức, tình cảm, niềm tin, ý chí – trong đó tri thức là phương thức tồn tại cơ bản). Về AI: người máy thông minh chỉ là kết cấu kỹ thuật và quá trình vật lý do con người lập trình, không có bản chất xã hội nên không có ý thức như người.",
          whyWrong: {
            0: "Tri thức, tình cảm, ý chí là các lớp cấu trúc (chiều ngang), không phải chiều sâu nội tâm; AI không có ý thức như con người.",
            2: "'Cái siêu ngã' là thuật ngữ phân tâm học của S. Freud, không nằm trong phân loại cấp độ ý thức của giáo trình Mác – Lênin.",
            3: "Trí tuệ nhân tạo là công cụ vật chất bên ngoài, không phải một thành tố nội tại trong kết cấu ý thức con người."
          }
        },
        {
          id: "c2-10",
          tag: "core",
          question:
            "Trong mối quan hệ biện chứng giữa vật chất và ý thức, chủ nghĩa duy vật biện chứng khẳng định vật chất quyết định những phương diện nào của ý thức và ý thức tác động trở lại vật chất bằng con đường nào?",
          options: [
            "Vật chất quyết định nguồn gốc, nội dung, bản chất, kết cấu, sự vận động và phát triển của ý thức; Ý thức có tính độc lập tương đối và tác động trở lại vật chất thông qua hoạt động thực tiễn của con người",
            "Vật chất chỉ quyết định nguồn gốc của ý thức; Ý thức có thể tự mình trực tiếp biến đổi thế giới vật chất mà không cần thực tiễn",
            "Vật chất quyết định hình thức, kết quả và hiện tượng của ý thức; Ý thức tác động thụ động một chiều vào vật chất",
            "Vật chất và ý thức ngang bằng nhau, không cái nào quyết định cái nào"
          ],
          correct: 0,
          whyCorrect:
            "Vật chất quyết định toàn diện ý thức (nguồn gốc, nội dung, bản chất, kết cấu, sự vận động và phát triển). Ngược lại, ý thức có tính độc lập tương đối và tác động trở lại vật chất (theo 2 hướng: tích cực thúc đẩy hoặc tiêu cực kìm hãm) nhất thiết phải THÔNG QUA HOẠT ĐỘNG THỰC TIỄN của con người.",
          whyWrong: {
            1: "Tự bản thân ý thức (ý nghĩ suông) không thể làm thay đổi hiện thực vật chất nếu không thông qua hoạt động thực tiễn.",
            2: "Bỏ sót các phương diện cốt lõi (nguồn gốc, nội dung, bản chất) và nói ý thức tác động 'thụ động' là sai (ý thức có tính năng động, sáng tạo).",
            3: "Cho rằng không cái nào quyết định cái nào là lập trường nhị nguyên luận, trái với chủ nghĩa duy vật biện chứng."
          }
        },
        {
          id: "c2-11",
          tag: "core",
          question:
            "Nguyên tắc phương pháp luận rút ra từ mối quan hệ biện chứng giữa vật chất và ý thức đòi hỏi điều gì?",
          options: [
            "Chỉ cần xuất phát từ ý chí và quyết tâm chủ quan để vượt qua mọi quy luật khách quan",
            "Tôn trọng tính khách quan kết hợp với phát huy tính năng động chủ quan; chống bệnh chủ quan duy ý chí đồng thời chống thái độ thụ động, ỷ lại, bảo thủ trì trệ",
            "Tuyệt đối hóa điều kiện vật chất, ngồi chờ hoàn cảnh tự thay đổi rồi mới hành động",
            "Đặt mục tiêu vượt xa điều kiện vật chất hiện có để tạo động lực tinh thần tuyệt đối"
          ],
          correct: 1,
          whyCorrect:
            "Vì vật chất quyết định ý thức nên phải tôn trọng khách quan, xuất phát từ thực tế khách quan (chống chủ quan duy ý chí). Vì ý thức tác động tích cực trở lại vật chất nên phải phát huy tính năng động sáng tạo của ý thức và nhân tố con người (chống thụ động, ỷ lại, bảo thủ trì trệ).",
          whyWrong: {
            0: "Hành động bất chấp điều kiện và quy luật khách quan chính là biểu hiện của bệnh chủ quan duy ý chí (duy tâm).",
            2: "Ngồi chờ hoàn cảnh tự thay đổi là sai lầm của chủ nghĩa duy vật siêu hình ('khách quan chủ nghĩa', thụ động).",
            3: "Đặt mục tiêu thoát ly điều kiện vật chất hiện có sẽ rơi vào phiêu lưu, duy ý chí và thất bại trong thực tiễn."
          }
        }
      ]
    },
    {
      id: "p4",
      code: "PHẦN 4 • CHƯƠNG 2 (MỤC II.1 & II.2a)",
      title: "Phép biện chứng duy vật & Hai nguyên lý cơ bản",
      description:
        "Biện chứng khách quan vs chủ quan (Có thi), khái niệm phép biện chứng duy vật, Nguyên lý về mối liên hệ phổ biến và Nguyên lý về sự phát triển (đánh dấu Quan trọng).",
      notice:
        "Slide đánh dấu: '1) 2 loại hình biện chứng và phép BCDV (Có thi)' và '2) Nội dung của phép biện chứng duy vật (quan trọng)'. Ghi nhớ số lượng tính chất của từng nguyên lý!",
      cheatsheet: [
        "Biện chứng khách quan: biện chứng của bản thân thế giới vật chất độc lập với ý thức. Biện chứng chủ quan: sự phản ánh BCKQ vào tư duy/nhận thức của con người.",
        "Ăngghen: Phép biện chứng là khoa học về những QUY LUẬT PHỔ BIẾN NHẤT của mọi vận động (tự nhiên, xã hội, tư duy). Lênin: định nghĩa vắn tắt là 'học thuyết về sự thống nhất của các mặt đối lập'.",
        "Kết cấu PBCDV: 2 nguyên lý cơ bản, 3 quy luật cơ bản, 6 cặp phạm trù.",
        "Nguyên lý mối liên hệ phổ biến: 3 tính chất (KHÁCH QUAN – PHỔ BIẾN – ĐA DẠNG PHONG PHÚ) => Rút ra Quan điểm TOÀN DIỆN (chống phiến diện, chiết trung, ngụy biện) & LỊCH SỬ – CỤ THỂ.",
        "Nguyên lý sự phát triển: vận động theo khuynh hướng ĐI LÊN. Phân biệt Tiến hóa (từ từ, biến đổi hình thức) vs Tiến bộ (giá trị tích cực, cải thiện xã hội). Có 4 tính chất (KHÁCH QUAN – PHỔ BIẾN – KẾ THỪA – ĐA DẠNG PHONG PHÚ) => Nguyên tắc PHÁT TRIỂN (chống bảo thủ, trì trệ)."
      ],
      questions: [
        {
          id: "c2-12",
          tag: "exam",
          question:
            "Theo Triết học Mác – Lênin, sự khác biệt và mối quan hệ giữa Biện chứng khách quan và Biện chứng chủ quan là gì?",
          options: [
            "Biện chứng khách quan là biện chứng trong tư duy; Biện chứng chủ quan là biện chứng của giới tự nhiên",
            "Biện chứng khách quan là biện chứng của bản thân thế giới tồn tại độc lập với ý thức; Biện chứng chủ quan là sự phản ánh biện chứng khách quan vào đầu óc con người (BCKQ quy định BCCQ)",
            "Biện chứng chủ quan quyết định và sản sinh ra biện chứng khách quan của mọi sự vật",
            "Hai loại hình biện chứng hoàn toàn trùng khít nhau 100%, không có tính độc lập tương đối"
          ],
          correct: 1,
          whyCorrect:
            "Biện chứng khách quan chỉ những mối liên hệ, vận động, phát triển của bản thân thế giới tồn tại khách quan; Biện chứng chủ quan (tư duy biện chứng) là sự phản ánh BCKQ vào đời sống ý thức con người. BCKQ quy định BCCQ, song BCCQ có tính độc lập tương đối.",
          whyWrong: {
            0: "Đảo ngược hoàn toàn khái niệm giữa biện chứng khách quan và biện chứng chủ quan.",
            2: "Quan điểm cho rằng biện chứng của tư tưởng/ý niệm sản sinh ra biện chứng của sự vật là phép biện chứng duy tâm của Hegel.",
            3: "Giữa chúng không hoàn toàn trùng khít vì quá trình nhận thức của con người còn tuân theo các quy luật mang tính mục đích và sáng tạo."
          }
        },
        {
          id: "c2-13",
          tag: "exam",
          question:
            "Ph. Ăngghen xác định đối tượng nghiên cứu của phép biện chứng là khoa học về điều gì, và nội dung của phép biện chứng duy vật gồm mấy bộ phận cơ bản?",
          options: [
            "Khoa học về những quy luật phổ biến nhất của mọi vận động (tự nhiên, xã hội và tư duy); gồm 2 nguyên lý, 3 quy luật cơ bản và 6 cặp phạm trù",
            "Khoa học về các hiện tượng riêng biệt của vũ trụ; gồm 3 nguyên lý, 2 quy luật và 6 cặp phạm trù",
            "Khoa học về quá trình hình thành ý niệm tuyệt đối; gồm 2 nguyên lý, 4 quy luật và 5 cặp phạm trù",
            "Khoa học về các mối liên hệ bên ngoài của sự vật; gồm 3 nguyên lý, 3 quy luật và 3 cặp phạm trù"
          ],
          correct: 0,
          whyCorrect:
            "Ph. Ăngghen định nghĩa phép biện chứng là khoa học về những quy luật phổ biến nhất của mọi vận động và phát triển của tự nhiên, xã hội và tư duy. Hệ thống nội dung của PBCDV gồm: 2 nguyên lý cơ bản, 3 quy luật cơ bản và 6 cặp phạm trù.",
          whyWrong: {
            1: "PBCDV nghiên cứu quy luật phổ biến nhất chứ không phải hiện tượng riêng biệt, và có 2 nguyên lý – 3 quy luật chứ không phải 3 nguyên lý – 2 quy luật.",
            2: "Ý niệm tuyệt đối thuộc phép biện chứng duy tâm của Hegel; sai số lượng quy luật và cặp phạm trù.",
            3: "PBCDV nghiên cứu cả mối liên hệ bên trong lẫn bên ngoài và chỉ có 2 nguyên lý cơ bản, 6 cặp phạm trù."
          }
        },
        {
          id: "c2-14",
          tag: "core",
          question:
            "Phép biện chứng duy vật nghiên cứu loại mối liên hệ nào và các mối liên hệ trong Nguyên lý về mối liên hệ phổ biến có những tính chất cơ bản nào?",
          options: [
            "Nghiên cứu mối liên hệ riêng biệt của sự vật; có 3 tính chất: trừu tượng, khách quan, phổ biến",
            "Nghiên cứu mối liên hệ phổ biến nhất; có 3 tính chất: tính khách quan, tính phổ biến và tính đa dạng, phong phú",
            "Nghiên cứu mối liên hệ bên ngoài sự vật; có 3 tính chất: hệ thống, cụ thể, chủ quan",
            "Nghiên cứu mối liên hệ bản chất sâu xa của tự nhiên; có 4 tính chất: khách quan, chủ quan, phổ biến, kế thừa"
          ],
          correct: 1,
          whyCorrect:
            "Khác với khoa học cụ thể nghiên cứu mối liên hệ đặc thù từng ngành, PBCDV nghiên cứu những mối liên hệ phổ biến nhất trong cả tự nhiên, xã hội và tư duy. Mối liên hệ phổ biến có 3 tính chất cơ bản: Tính khách quan, Tính phổ biến và Tính đa dạng, phong phú.",
          whyWrong: {
            0: "Mối liên hệ riêng biệt thuộc đối tượng các khoa học cụ thể; 'tính trừu tượng' không nằm trong 3 tính chất của mối liên hệ.",
            2: "Mối liên hệ mang tính khách quan chứ không có 'tính chủ quan'.",
            3: "Tính kế thừa là tính chất thứ 4 của Nguyên lý về sự phát triển, không phải của Nguyên lý mối liên hệ phổ biến; không có 'tính chủ quan'."
          }
        },
        {
          id: "c2-15",
          tag: "core",
          question:
            "Khi thực hiện Nguyên tắc toàn diện (rút ra từ Nguyên lý mối liên hệ phổ biến), cần phân biệt và chống lại 'chủ nghĩa chiết trung' và 'thuật ngụy biện' như thế nào?",
          options: [
            "Chiết trung là chỉ xem xét một mặt; Ngụy biện là xem xét toàn bộ các mặt một cách đồng đều",
            "Chiết trung là lắp ghép vô nguyên tắc các mối liên hệ trái ngược nhau; Ngụy biện là đánh tráo các mối liên hệ cơ bản thành không cơ bản hoặc ngược lại",
            "Chiết trung là tôn trọng quy luật khách quan; Ngụy biện là vận dụng tư duy biện chứng mềm dẻo",
            "Cả chiết trung và ngụy biện đều là hai biểu hiện tích cực của quan điểm lịch sử – cụ thể"
          ],
          correct: 1,
          whyCorrect:
            "Nguyên tắc toàn diện yêu cầu nhìn bao quát mọi mặt nhưng phải rút ra mối liên hệ cơ bản, chủ yếu; do đó đối lập với phiến diện (một chiều), chủ nghĩa chiết trung (lắp ghép vô nguyên tắc các mối liên hệ trái ngược) và thuật ngụy biện (cố tình đánh tráo vị trí cơ bản thành không cơ bản hoặc ngược lại).",
          whyWrong: {
            0: "Chỉ xem xét một mặt là quan điểm phiến diện, không phải định nghĩa của chủ nghĩa chiết trung.",
            2: "Cả chiết trung lẫn ngụy biện đều là những sai lầm phương pháp luận xuyên tạc tư duy biện chứng, không phải tôn trọng quy luật khách quan.",
            3: "Chiết trung và ngụy biện là hai thái cực sai lầm cần phải chống lại, không phải biểu hiện tích cực."
          }
        },
        {
          id: "c2-16",
          tag: "core",
          question:
            "Theo Nguyên lý về sự phát triển, khái niệm 'Tiến hóa' và 'Tiến bộ' khác nhau như thế nào?",
          options: [
            "Tiến hóa là vận động đi xuống; Tiến bộ là vận động lặp lại theo vòng tròn",
            "Tiến hóa là một dạng phát triển diễn ra từ từ, thường là sự biến đổi hình thức từ đơn giản đến phức tạp (thích nghi); Tiến bộ là quá trình biến đổi có giá trị tích cực, cải thiện thực trạng xã hội từ chưa hoàn thiện đến hoàn thiện hơn",
            "Tiến hóa chỉ diễn ra trong xã hội loài người; Tiến bộ chỉ diễn ra trong giới tự nhiên vô sinh",
            "Tiến hóa và tiến bộ là hai khái niệm đồng nghĩa hoàn toàn với khái niệm vận động nói chung"
          ],
          correct: 1,
          whyCorrect:
            "Giáo trình phân biệt rõ: Tiến hóa là một dạng của phát triển, diễn ra từ từ (biến đổi hình thức từ đơn giản đến phức tạp, gắn với khả năng thích nghi sinh tồn); còn Tiến bộ nhấn mạnh chiều hướng phát triển có giá trị tích cực, cải thiện thực trạng xã hội hoàn thiện hơn và thường lượng hóa được bằng tiêu chí.",
          whyWrong: {
            0: "Vận động đi xuống là thoái bộ, không phải tiến hóa; lặp lại vòng tròn không phải tiến bộ.",
            2: "Bị đảo ngược lĩnh vực: thuyết tiến hóa ban đầu giải thích sự thích nghi của cơ thể sống, còn tiến bộ gắn liền với đánh giá giá trị xã hội.",
            3: "Không phải mọi vận động đều là phát triển (có vận động đi xuống, tuần hoàn), nên không thể đồng nhất với vận động nói chung."
          }
        },
        {
          id: "c2-17",
          tag: "core",
          question:
            "Nguyên lý về sự phát triển khẳng định sự phát triển có những tính chất cơ bản nào và yêu cầu gì về mặt phương pháp luận?",
          options: [
            "Tính khách quan, tính phổ biến, tính đa dạng và tính kế thừa; yêu cầu đặt đối tượng trong sự vận động, sớm phát hiện ủng hộ cái mới, biết kế thừa chọn lọc, chống bảo thủ trì trệ",
            "Tính cụ thể, tính phổ biến, tính đa dạng và tính chủ quan; yêu cầu phủ định sạch trơn cái cũ để xây cái mới",
            "Tính hệ thống, tính cụ thể, tính chủ quan và tính đa dạng; yêu cầu giữ nguyên trạng thái ổn định hiện tại",
            "Tính trừu tượng, tính khách quan, tính phổ biến và tính vĩnh viễn; yêu cầu áp dụng một khuôn mẫu cho mọi giai đoạn"
          ],
          correct: 0,
          whyCorrect:
            "Sự phát triển mang 4 tính chất: Khách quan, Phổ biến, Kế thừa và Đa dạng, phong phú (nhiều hơn Nguyên lý MLH phổ biến ở 'tính kế thừa'). Nguyên tắc phát triển yêu cầu nhìn thấy xu hướng biến đổi, ủng hộ cái mới hợp quy luật, kế thừa yếu tố tích cực của cái cũ và chống bảo thủ, trì trệ, định kiến.",
          whyWrong: {
            1: "Sự phát triển mang tính khách quan (không có 'tính chủ quan') và có tính kế thừa (không được phủ định sạch trơn cái cũ).",
            2: "Khuyên 'giữ nguyên trạng thái ổn định' chính là quan điểm bảo thủ, siêu hình.",
            3: "Vì phát triển có tính đa dạng theo từng giai đoạn nên phải chọn biện pháp tác động phù hợp từng giai đoạn, không thể rập khuôn một mẫu."
          }
        }
      ]
    },
    {
      id: "p5",
      code: "PHẦN 5 • CHƯƠNG 2 (MỤC II.2b, II.2c & III)",
      title: "3 Quy luật cơ bản, 6 Cặp phạm trù & Lý luận nhận thức",
      description:
        "Quy luật Lượng – Chất, Quy luật Mâu thuẫn (hạt nhân), Quy luật Phủ định của phủ định (Có thi), các cặp phạm trù cơ bản và con đường biện chứng của nhận thức.",
      notice:
        "Đừng nhầm vai trò 3 quy luật: Lượng–Chất = CÁCH THỨC; Mâu thuẫn = NGUỒN GỐC, ĐỘNG LỰC (Hạt nhân); Phủ định của phủ định = KHUYNH HƯỚNG (Đường xoáy ốc).",
      cheatsheet: [
        "Quy luật Lượng – Chất (CÁCH THỨC phát triển): Độ (khoảng thống nhất chất – lượng), Điểm nút (giới hạn lượng đổi làm chất đổi), Bước nhảy (quá trình đổi chất tại điểm nút). Chống TẢ KHUYNH (nóng vội, duy ý chí) và HỮU KHUYNH (bảo thủ, trì trệ). Ví dụ: 'Tích tiểu thành đại'.",
        "Quy luật Mâu thuẫn (HẠT NHÂN PBCDV – NGUỒN GỐC, ĐỘNG LỰC): Sự thống nhất mang tính TƯƠNG ĐỐI, tạm thời; Sự đấu tranh mang tính TUYỆT ĐỐI, vĩnh viễn. Phương pháp nhận biết: 'Phân đôi cái thống nhất và nhận thức các mặt đối lập của nó'. Giải quyết theo nguyên tắc đấu tranh (không điều hòa) và quan điểm LỊCH SỬ – CỤ THỂ. Ví dụ: 'Thuyết Âm – Dương'.",
        "Quy luật Phủ định của phủ định (CÓ THI – KHUYNH HƯỚNG phát triển theo đường XOÁY ỐC đi lên): Phủ định biện chứng tự thân, có kế thừa (4 tính chất: khách quan, kế thừa, phổ biến, đa dạng) vs Phủ định siêu hình (sạch trơn). Ví dụ: 'Một vốn bốn lời', hạt lúa -> cây lúa -> nhiều hạt lúa.",
        "Cặp phạm trù: Phạm trù mới xuất hiện do tiến trình phát triển của NHẬN THỨC. Cái đơn nhất (chỉ 1 SVHT có) vs Cái chung (lặp lại nhiều SVHT); Nguyên nhân – Kết quả CHUYỂN HÓA lẫn nhau; ranh giới Tất nhiên – Ngẫu nhiên mang tính TƯƠNG ĐỐI; Nội dung – Hình thức KHÔNG phải quan hệ 1–1.",
        "Lý luận nhận thức: Cảm tính (thu nhận tư liệu phong phú; Cảm giác phản ánh vài thuộc tính riêng lẻ; BIỂU TƯỢNG là khâu trung gian lên lý tính) -> Lý tính (kết luận mang tính bản chất qua khái niệm, phán đoán, suy luận)."
      ],
      questions: [
        {
          id: "c2-18",
          tag: "core",
          question:
            "Trong phép biện chứng duy vật, 'Quy luật' là gì? Và ba quy luật cơ bản (Lượng – Chất, Mâu thuẫn, Phủ định của phủ định) lần lượt chỉ ra những phương diện nào của sự vận động, phát triển?",
          options: [
            "Quy luật là mối liên hệ ngẫu nhiên bề ngoài; 3 quy luật lần lượt chỉ ra: nguồn gốc, cách thức, kết quả",
            "Quy luật là mối liên hệ phổ biến, khách quan, bản chất, bền vững, tất yếu giữa các đối tượng; 3 quy luật lần lượt chỉ ra: Cách thức (Lượng – Chất), Nguồn gốc & động lực (Mâu thuẫn), Khuynh hướng (Phủ định của phủ định)",
            "Quy luật là khái niệm do tư duy đặt ra; 3 quy luật lần lượt chỉ ra: Khuynh hướng (Lượng – Chất), Cách thức (Mâu thuẫn), Nguồn gốc (Phủ định của phủ định)",
            "Quy luật là mối liên hệ chủ quan nhất thời; cả 3 quy luật đều chỉ ra nguyên nhân bên ngoài của sự vật"
          ],
          correct: 1,
          whyCorrect:
            "Định nghĩa chuẩn: Quy luật là mối liên hệ phổ biến, khách quan, bản chất, bền vững, tất yếu giữa các đối tượng và nhất định tác động khi đủ điều kiện. Quy luật Lượng–Chất chỉ ra CÁCH THỨC; Quy luật Mâu thuẫn chỉ ra NGUỒN GỐC, ĐỘNG LỰC; Quy luật Phủ định của phủ định chỉ ra KHUYNH HƯỚNG phát triển.",
          whyWrong: {
            0: "Quy luật phải là mối liên hệ bản chất, tất yếu (không phải ngẫu nhiên bề ngoài) và đảo nhầm vị trí Lượng–Chất với Mâu thuẫn.",
            2: "Quy luật tồn tại khách quan không do tư duy tự đặt ra, và đảo lộn hoàn toàn chức năng của cả 3 quy luật.",
            3: "Quy luật có tính khách quan, bền vững và chỉ ra sự tự thân vận động bên trong sự vật."
          }
        },
        {
          id: "c2-19",
          tag: "core",
          question:
            "Trong Quy luật Lượng – Chất, khái niệm 'Độ', 'Điểm nút', 'Bước nhảy' là gì? Và căn bệnh 'tả khuynh' trong hoạt động thực tiễn biểu hiện như thế nào?",
          options: [
            "Độ là nơi chất đổi; Điểm nút là khoảng lượng chưa đổi; Tả khuynh là bảo thủ, trì trệ, không dám đổi mới",
            "Độ là khoảng giới hạn thống nhất giữa chất và lượng (lượng đổi chưa làm chất đổi căn bản); Điểm nút là giới hạn tại đó lượng đổi trực tiếp dẫn tới chất đổi; Bước nhảy là quá trình thay đổi về chất tại điểm nút; Tả khuynh là nóng vội, chủ quan, duy ý chí (muốn thực hiện bước nhảy khi chưa tích lũy đủ lượng)",
            "Độ gắn với chất; Bước nhảy gắn với lượng; Tả khuynh là kết hợp hài hòa giữa lý luận và thực tiễn",
            "Mọi sự thay đổi nhỏ về lượng đều lập tức làm thay đổi căn bản về chất; Tả khuynh là quá thận trọng"
          ],
          correct: 1,
          whyCorrect:
            "Trong giới hạn 'Độ', sự thay đổi về lượng chưa làm thay đổi căn bản chất của sự vật; chỉ khi tích lũy lượng đạt tới 'Điểm nút' mới diễn ra 'Bước nhảy' chuyển sang chất mới. Bệnh TẢ KHUYNH là nóng vội, chủ quan duy ý chí (đốt cháy giai đoạn khi chưa đủ lượng), còn HỮU KHUYNH là bảo thủ, trì trệ (đủ lượng đến điểm nút nhưng không dám thực hiện bước nhảy).",
          whyWrong: {
            0: "Đảo lộn định nghĩa Độ – Điểm nút và nhầm biểu hiện của bệnh hữu khuynh (bảo thủ, trì trệ) sang tả khuynh.",
            2: "Ngược lại trong sơ đồ bài giảng: Độ gắn với giới hạn thay đổi của lượng, còn Bước nhảy gắn với sự chuyển hóa về chất; tả khuynh là sai lầm chứ không phải điều tích cực.",
            3: "Không phải mọi sự thay đổi về lượng đều làm đổi chất ngay lập tức (khi còn trong giới hạn 'Độ' thì chất căn bản chưa đổi)."
          }
        },
        {
          id: "c2-20",
          tag: "core",
          question:
            "Quy luật nào được V.I. Lênin xác định là 'hạt nhân của phép biện chứng duy vật'? Trong quy luật này, tính chất của 'sự thống nhất' và 'sự đấu tranh' giữa các mặt đối lập như thế nào?",
          options: [
            "Quy luật Lượng – Chất; cả thống nhất và đấu tranh đều tuyệt đối, vĩnh viễn",
            "Quy luật Phủ định của phủ định; thống nhất là tuyệt đối, đấu tranh là tương đối",
            "Quy luật Mâu thuẫn (thống nhất và đấu tranh của các mặt đối lập); sự thống nhất mang tính tương đối, tạm thời còn sự đấu tranh mang tính tuyệt đối, vĩnh viễn",
            "Quy luật Đồng nhất của tư duy; thống nhất và đấu tranh đều chỉ mang tính tương đối"
          ],
          correct: 2,
          whyCorrect:
            "V.I. Lênin coi Quy luật mâu thuẫn là hạt nhân của PBCDV ('Sự phát triển là một cuộc đấu tranh giữa các mặt đối lập'). Sự thống nhất gắn với trạng thái đứng im có điều kiện nên mang tính TƯƠNG ĐỐI, TẠM THỜI; còn sự đấu tranh gắn với sự tự thân vận động không ngừng nên mang tính TUYỆT ĐỐI, VĨNH VIỄN.",
          whyWrong: {
            0: "Quy luật Lượng – Chất chỉ ra cách thức phát triển, không phải hạt nhân; sự thống nhất không mang tính tuyệt đối.",
            1: "Quy luật Phủ định của phủ định chỉ ra khuynh hướng phát triển; đảo ngược tính chất của thống nhất và đấu tranh.",
            3: "Quy luật đồng nhất thuộc lôgích hình thức, không phải một trong 3 quy luật cơ bản của phép biện chứng duy vật."
          }
        },
        {
          id: "c2-21",
          tag: "core",
          question:
            "Theo phép biện chứng duy vật, phương pháp giúp con người nhận thức mâu thuẫn trong một sự vật và nguyên tắc giải quyết mâu thuẫn (vì mâu thuẫn đa dạng, phong phú) là gì?",
          options: [
            "Phân đôi cái thống nhất và nhận thức các mặt đối lập của nó; giải quyết bằng nguyên tắc đấu tranh (không điều hòa) và phải tôn trọng quan điểm lịch sử – cụ thể",
            "Đợi điều kiện chín muồi tự nhiên rồi hòa giải tuyệt đối các mặt đối lập để giữ yên ổn",
            "Áp dụng rập khuôn một kinh nghiệm cũ cho mọi loại mâu thuẫn bên trong và bên ngoài",
            "Tạo ra các yếu tố chủ quan duy ý chí để xóa bỏ mọi mâu thuẫn ngay lập tức"
          ],
          correct: 0,
          whyCorrect:
            "V.I. Lênin chỉ rõ phương pháp nhận thức mâu thuẫn là 'phân đôi cái thống nhất và nhận thức các mặt đối lập của nó'. Khi giải quyết mâu thuẫn phải theo nguyên tắc đấu tranh (không điều hòa mâu thuẫn) và vì mâu thuẫn rất đa dạng (bên trong/ngoài, cơ bản/không cơ bản, đối kháng/không đối kháng) nên phải tôn trọng quan điểm LỊCH SỬ – CỤ THỂ.",
          whyWrong: {
            1: "Điều hòa mâu thuẫn sẽ làm trì trệ, không giải quyết được tận gốc để sự vật phát triển.",
            2: "Áp dụng rập khuôn, máy móc vi phạm tính đa dạng của mâu thuẫn và rơi vào chủ nghĩa giáo điều.",
            3: "Mâu thuẫn có tính khách quan, không thể xóa bỏ bằng ý chí chủ quan bất chấp điều kiện chín muồi."
          }
        },
        {
          id: "c2-22",
          tag: "exam",
          question:
            "Theo Quy luật Phủ định của phủ định, khuynh hướng của sự phát triển được biểu thị bằng hình ảnh nào? Và điểm khác biệt cốt lõi giữa Phủ định biện chứng với Phủ định siêu hình là gì?",
          options: [
            "Đường thẳng vô tận; Phủ định biện chứng xóa bỏ hoàn toàn cái cũ để bắt đầu lại từ đầu",
            "Đường tròn khép kín lặp lại nguyên xi cái cũ; Phủ định biện chứng chỉ do tác động bên ngoài",
            "Đường xoáy ốc đi lên; Phủ định biện chứng là tự thân phủ định, có tính kế thừa có chọn lọc tạo tiền đề phát triển, còn phủ định siêu hình là phủ định sạch trơn làm chấm dứt sự phát triển",
            "Đường elip lặp lại; Phủ định biện chứng chỉ diễn ra trong lĩnh vực xã hội loài người"
          ],
          correct: 2,
          whyCorrect:
            "Qua các chu kỳ phủ định của phủ định (tối thiểu 2 lần phủ định), cái mới ra đời dường như lặp lại cái ban đầu nhưng trên cơ sở cao hơn, tạo nên đường XOÁY ỐC đi lên. Phủ định biện chứng có 4 tính chất (khách quan/tự thân, kế thừa, phổ biến, đa dạng), khác hẳn phủ định siêu hình (xóa sạch từ bên ngoài, chấm dứt phát triển).",
          whyWrong: {
            0: "Phát triển có tính quanh co, phức tạp, kế thừa nên không đi theo đường thẳng; xóa bỏ hoàn toàn cái cũ là phủ định siêu hình.",
            1: "Đường tròn khép kín là quan điểm tuần hoàn siêu hình; tác động bên ngoài chấm dứt sự vật cũng là phủ định siêu hình.",
            3: "Không có hình ảnh đường elip trong quy luật này; phủ định biện chứng mang tính phổ biến trong cả tự nhiên, xã hội và tư duy."
          }
        },
        {
          id: "c2-23",
          tag: "exam",
          question:
            "Hãy ghép ĐÚNG 3 câu tục ngữ/học thuyết quen thuộc trong bài tập cuối kỳ: (1) 'Tích tiểu thành đại', (2) 'Thuyết Âm – Dương', (3) 'Một vốn bốn lời' với 3 quy luật cơ bản của phép biện chứng duy vật:",
          options: [
            "(1) Quy luật Mâu thuẫn; (2) Quy luật Lượng – Chất; (3) Quy luật Phủ định của phủ định",
            "(1) Quy luật Lượng – Chất; (2) Quy luật Mâu thuẫn; (3) Quy luật Phủ định của phủ định",
            "(1) Quy luật Lượng – Chất; (2) Quy luật Phủ định của phủ định; (3) Quy luật Mâu thuẫn",
            "(1) Quy luật Phủ định của phủ định; (2) Quy luật Mâu thuẫn; (3) Quy luật Lượng – Chất"
          ],
          correct: 1,
          whyCorrect:
            "(1) 'Tích tiểu thành đại' phản ánh sự tích lũy dần về lượng dẫn đến biến đổi về chất (Quy luật Lượng – Chất). (2) 'Thuyết Âm – Dương' phản ánh hai mặt đối lập vừa thống nhất vừa đấu tranh, chuyển hóa (Quy luật Mâu thuẫn). (3) 'Một vốn bốn lời' (giống 1 hạt lúa -> cây lúa -> nhiều hạt lúa mới) phản ánh chu kỳ phát triển cao hơn về lượng và chất của Quy luật Phủ định của phủ định.",
          whyWrong: {
            0: "Nhầm lẫn giữa (1) tích lũy lượng thành chất với quy luật mâu thuẫn.",
            2: "Nhầm lẫn Thuyết Âm – Dương (hai mặt đối lập) sang phủ định của phủ định.",
            3: "Nhầm lẫn 'Tích tiểu thành đại' với 'Một vốn bốn lời'."
          }
        },
        {
          id: "c2-24",
          tag: "core",
          question:
            "Chủ nghĩa duy vật biện chứng khẳng định sự xuất hiện của bất kỳ phạm trù mới nào cũng do tiến trình phát triển của yếu tố nào quy định? Và phạm trù 'Cái đơn nhất' khác 'Cái chung' ở điểm nào?",
          options: [
            "Do tiến trình phát triển của kinh nghiệm; Cái đơn nhất lặp lại ở nhiều sự vật còn Cái chung chỉ có ở một sự vật",
            "Do tiến trình phát triển của nhận thức; Cái đơn nhất chỉ các mặt, đặc điểm chỉ có ở MỘT sự vật không lặp lại ở sự vật khác, còn Cái chung là những mặt, thuộc tính lặp lại trong NHIỀU sự vật, hiện tượng khác",
            "Do tiến trình phát triển của thói quen; Cái đơn nhất tồn tại độc lập bên ngoài cái riêng",
            "Do tiến trình phát triển của kỹ năng; Cái chung tồn tại độc lập, tự thân sinh ra cái riêng"
          ],
          correct: 1,
          whyCorrect:
            "Phạm trù là những nấc thang nhận thức nên sự xuất hiện của bất kỳ phạm trù mới nào đều được quy định bởi tiến trình phát triển của NHẬN THỨC. Trong cặp phạm trù: chỉ Cái riêng tồn tại độc lập; Cái đơn nhất chỉ đặc điểm riêng có ở 1 sự vật không lặp lại, còn Cái chung là thuộc tính lặp lại ở nhiều sự vật (cả hai đều tồn tại trong cái riêng và có thể chuyển hóa lẫn nhau).",
          whyWrong: {
            0: "Quy định bởi tiến trình nhận thức (không chỉ kinh nghiệm cảm tính), và bị đảo ngược định nghĩa Cái đơn nhất với Cái chung.",
            2: "Không phải do thói quen; cái đơn nhất là thuộc tính nên không tồn tại độc lập tách rời cái riêng.",
            3: "Coi cái chung tồn tại độc lập và sinh ra cái riêng là sai lầm của phái 'duy thực' (như Plato), đã bị CNDVBC bác bỏ."
          }
        },
        {
          id: "c2-25",
          tag: "core",
          question:
            "Về hai cặp phạm trù Nguyên nhân – Kết quả và Tất nhiên – Ngẫu nhiên, khẳng định nào sau đây là ĐÚNG?",
          options: [
            "Nguyên nhân và kết quả đối lập tuyệt đối không bao giờ đổi chỗ cho nhau; ranh giới tất nhiên và ngẫu nhiên là tuyệt đối",
            "Nguyên nhân và kết quả có thể chuyển hóa lẫn nhau (tạo chuỗi nhân quả vô tận); ranh giới giữa tất nhiên và ngẫu nhiên chỉ mang tính tương đối",
            "Kết quả luôn xuất hiện trước nguyên nhân; ngẫu nhiên không liên quan gì đến tất nhiên",
            "Nguyên nhân chỉ nằm bên ngoài sự vật; tất nhiên và ngẫu nhiên không bao giờ chuyển hóa cho nhau"
          ],
          correct: 1,
          whyCorrect:
            "Trong mối liên hệ này hiện tượng A là kết quả, nhưng sang mối liên hệ tiếp theo A lại trở thành nguyên nhân sinh ra hiện tượng B -> nguyên nhân và kết quả CHUYỂN HÓA lẫn nhau. Tương tự, một hiện tượng có thể là tất nhiên trong quan hệ này nhưng là ngẫu nhiên trong quan hệ khác -> ranh giới giữa chúng mang tính TƯƠNG ĐỐI.",
          whyWrong: {
            0: "Coi ranh giới là tuyệt đối và không đổi chỗ cho nhau là tư duy siêu hình, cứng nhắc.",
            2: "Về mặt thời gian, nguyên nhân luôn có trước kết quả; và cái tất nhiên luôn vạch đường đi cho mình thông qua vô số cái ngẫu nhiên.",
            3: "Nguyên nhân có thể là sự tương tác giữa các mặt ngay bên trong bản thân sự vật; tất nhiên và ngẫu nhiên có thể chuyển hóa lẫn nhau trong điều kiện nhất định."
          }
        },
        {
          id: "c2-26",
          tag: "core",
          question:
            "Theo quan điểm của chủ nghĩa duy vật biện chứng về cặp phạm trù Nội dung và Hình thức, luận điểm nào sau đây là SAI?",
          options: [
            "Hình thức của sự vật, hiện tượng do nội dung quyết định",
            "Hình thức xuất hiện trong sự quy định của nội dung và có sự tác động trở lại nội dung",
            "Muốn biến đổi sự vật trước hết phải chú ý thay đổi nội dung của nó",
            "Một nội dung chỉ có duy nhất một hình thức tương ứng và ngược lại"
          ],
          correct: 3,
          whyCorrect:
            "Luận điểm D là SAI! Mối quan hệ giữa nội dung và hình thức rất phong phú, linh hoạt: cùng một nội dung có thể biểu hiện qua nhiều hình thức khác nhau (ví dụ cùng một nội dung kinh tế nhưng tổ chức doanh nghiệp đa dạng), và ngược lại một hình thức có thể chứa đựng nhiều nội dung khác nhau.",
          whyWrong: {
            0: "Đây là luận điểm ĐÚNG: trong mối quan hệ biện chứng, nội dung giữ vai trò quyết định đối với hình thức.",
            1: "Đây là luận điểm ĐÚNG: hình thức phụ thuộc nội dung nhưng có tính độc lập tương đối, phù hợp thì thúc đẩy, không phù hợp thì kìm hãm nội dung.",
            2: "Đây là luận điểm ĐÚNG về ý nghĩa phương pháp luận: vì nội dung quyết định hình thức nên muốn biến đổi sự vật trước hết phải tác động thay đổi nội dung."
          }
        },
        {
          id: "c2-27",
          tag: "core",
          question:
            "Trong Lý luận nhận thức duy vật biện chứng, giai đoạn nào giúp chủ thể thu nhận nguồn tư liệu phong phú trực tiếp qua giác quan? Hình thức nào phản ánh vài thuộc tính riêng lẻ bên ngoài, và hình thức nào đóng vai trò 'khâu trung gian' chuyển từ nhận thức cảm tính lên nhận thức lý tính?",
          options: [
            "Nhận thức lý tính; Khái niệm phản ánh vài thuộc tính; Phán đoán là khâu trung gian",
            "Nhận thức cảm tính; Cảm giác phản ánh vài thuộc tính bên ngoài khi tiếp xúc trực tiếp; Biểu tượng là khâu trung gian chuyển lên nhận thức lý tính",
            "Nhận thức khoa học; Tri giác phản ánh vài thuộc tính riêng lẻ; Suy luận là khâu trung gian",
            "Nhận thức cảm tính; Suy luận phản ánh thuộc tính bên ngoài; Cảm giác là khâu trung gian"
          ],
          correct: 1,
          whyCorrect:
            "Nhận thức cảm tính (trực quan sinh động) thu nhận tư liệu phong phú trực tiếp từ khách thể qua 3 hình thức: (1) CẢM GIÁC (phản ánh vài thuộc tính riêng lẻ bên ngoài khi tiếp xúc trực tiếp), (2) TRI GIÁC (hình ảnh toàn vẹn bề ngoài), và (3) BIỂU TƯỢNG (tái hiện hình ảnh trong trí nhớ khi không còn tiếp xúc trực tiếp – đóng vai trò khâu trung gian chuyển lên nhận thức lý tính).",
          whyWrong: {
            0: "Khái niệm và phán đoán đều đã thuộc giai đoạn nhận thức lý tính (tư duy trừu tượng), không phải cảm tính.",
            2: "Tri giác phản ánh tổng hợp tương đối toàn vẹn các thuộc tính bề ngoài (không chỉ vài thuộc tính riêng lẻ); suy luận thuộc nhận thức lý tính.",
            3: "Suy luận là hình thức cao nhất của nhận thức lý tính; cảm giác là bước đầu tiên chứ không phải khâu trung gian chuyển lên lý tính."
          }
        },
        {
          id: "c2-28",
          tag: "core",
          question:
            "Theo chủ nghĩa duy vật biện chứng, quá trình chủ thể nhận thức đưa ra được những kết luận mang tính bản chất, quy luật về khách thể nhận thức (thông qua khái niệm, phán đoán, suy lý) là giai đoạn nào?",
          options: [
            "Nhận thức cảm tính",
            "Nhận thức kinh nghiệm",
            "Nhận thức đời thường",
            "Nhận thức lý tính"
          ],
          correct: 3,
          whyCorrect:
            "Nhận thức lý tính (tư duy trừu tượng) phản ánh gián tiếp, khái quát sự vật thông qua khái niệm, phán đoán và suy lý, nhờ đó vượt qua hiện tượng bề ngoài để đưa ra các kết luận phản ánh mối liên hệ bên trong, bản chất và quy luật của khách thể.",
          whyWrong: {
            0: "Nhận thức cảm tính chỉ mới phản ánh các đặc điểm, thuộc tính bề ngoài trực quan, chưa nắm bắt được bản chất bên trong.",
            1: "Nhận thức kinh nghiệm dừng ở mô tả, phân loại các sự kiện quan sát được, chưa khái quát sâu thành bản chất quy luật lý luận.",
            2: "Nhận thức đời thường (thông thường) hình thành tự phát trong sinh hoạt hằng ngày, thiếu tính hệ thống và sâu sắc về bản chất."
          }
        }
      ]
    },
    {
      id: "p6",
      code: "PHẦN 6 • CHƯƠNG 3 (TRỌNG TÂM ĐỀ CƯƠNG)",
      title: "Biện chứng LLSX – QHSX & Biện chứng CSHT – KTTT",
      description:
        "Trọng tâm 100% của Chương 3 trong file Đề cương ôn tập: Phương thức sản xuất, kết cấu LLSX & QHSX, quy luật phù hợp, CSHT – KTTT và 2 mục *NOTE về vận dụng dưới CNXH & Việt Nam.",
      notice:
        "Đề cương Word Chương 3 tập trung toàn lực vào 2 mục lớn này cùng 2 khung *NOTE về đặc điểm tác động dưới CNXH và công cuộc đổi mới ở Việt Nam!",
      cheatsheet: [
        "5 PTSX lịch sử: Cộng sản nguyên thủy -> Chiếm hữu nô lệ -> Phong kiến -> Tư bản chủ nghĩa -> Cộng sản chủ nghĩa. PTSX là sự thống nhất giữa LLSX (nội dung vật chất) và QHSX (hình thức xã hội).",
        "LLSX gồm Người lao động (mặt KT–XH, chủ thể sáng tạo & tiêu dùng) + Tư liệu sản xuất (mặt KT–KT: Đối tượng LĐ + Tư liệu LĐ [Phương tiện LĐ & CÔNG CỤ LAO ĐỘNG]). Công cụ lao động là yếu tố ĐỘNG NHẤT, CÁCH MẠNG NHẤT, tiêu chuẩn phân biệt các thời đại kinh tế. Trong LLSX hiện đại, KHOA HỌC vượt trước và thâm nhập vào mọi yếu tố sản xuất.",
        "QHSX gồm 3 mặt: (1) Quan hệ SỞ HỮU TLSX (quyết định bản chất QHSX, tiêu chuẩn phân biệt các chế độ xã hội); (2) Quan hệ tổ chức quản lý (quyết định trực tiếp quy mô, tốc độ, hiệu quả); (3) Quan hệ phân phối ('chất xúc tác' kinh tế).",
        "Quy luật QHSX phù hợp với trình độ LLSX (quy luật cơ bản nhất của phát triển xã hội): QHSX 'đi sau' hay 'vượt trước' đều KHÔNG phù hợp. *NOTE CNXH: tất yếu thiết lập chế độ công hữu TLSX chủ yếu và đòi hỏi trình độ tự giác cao để tránh 'biến dạng'.",
        "CSHT gồm QHSX thống trị (giữ địa vị chi phối), QHSX tàn dư, QHSX mầm mống. KTTT gồm quan điểm tư tưởng + thiết chế tương ứng (NHÀ NƯỚC có quyền lực mạnh nhất). CSHT quyết định KTTT (quan hệ vật chất quyết định quan hệ tinh thần); KTTT bảo vệ lợi ích kinh tế giai cấp thống trị, tác động 2 chiều (cùng chiều thúc đẩy / ngược chiều kìm hãm).",
        "*NOTE CNXH & VN: CSHT & KTTT XHCN không hình thành tự phát, phải qua CM XHCN và tiến hành từng bước. Việt Nam chủ trương: ĐỔI MỚI TOÀN DIỆN KINH TẾ và TỪNG BƯỚC ĐỔI MỚI CHÍNH TRỊ."
      ],
      questions: [
        {
          id: "c3-1",
          tag: "core",
          question:
            "Theo chủ nghĩa duy vật lịch sử, Phương thức sản xuất là gì và lịch sử loài người đã/đang trải qua 5 phương thức sản xuất theo đúng trình tự nào?",
          options: [
            "Là tổng hợp các quan điểm chính trị của xã hội; trình tự: Phong kiến -> Chiếm hữu nô lệ -> Tư bản -> Cộng sản",
            "Là cách thức con người tiến hành sản xuất vật chất, thống nhất giữa Lực lượng sản xuất và Quan hệ sản xuất (hai mối quan hệ 'song trùng'); trình tự: Cộng sản nguyên thủy -> Chiếm hữu nô lệ -> Phong kiến -> Tư bản chủ nghĩa -> Cộng sản chủ nghĩa",
            "Là tổng số công cụ lao động của một quốc gia; trình tự: Cộng sản nguyên thủy -> Phong kiến -> Chiếm hữu nô lệ -> Tư bản -> XHCN",
            "Là sự thống nhất giữa cơ sở hạ tầng và kiến trúc thượng tầng; trình tự: Nguyên thủy -> Nô lệ -> Đế quốc -> Cộng sản"
          ],
          correct: 1,
          whyCorrect:
            "Phương thức sản xuất là cách thức con người tiến hành sản xuất vật chất ở mỗi giai đoạn lịch sử, thống nhất biện chứng giữa LLSX (quan hệ con người – tự nhiên) và QHSX (quan hệ người – người). Trình tự 5 PTSX lịch sử: Cộng sản nguyên thủy -> Chiếm hữu nô lệ -> Phong kiến -> Tư bản chủ nghĩa -> Cộng sản chủ nghĩa.",
          whyWrong: {
            0: "Quan điểm chính trị thuộc kiến trúc thượng tầng; sai trình tự lịch sử (chiếm hữu nô lệ có trước phong kiến).",
            2: "Công cụ lao động chỉ là một yếu tố của LLSX, không phải toàn bộ PTSX; đảo ngược thứ tự Phong kiến và Chiếm hữu nô lệ.",
            3: "Thống nhất giữa CSHT và KTTT là cấu trúc của Hình thái KT-XH (cùng với LLSX), không phải định nghĩa của Phương thức sản xuất."
          }
        },
        {
          id: "c3-2",
          tag: "core",
          question:
            "Trong kết cấu của Lực lượng sản xuất, yếu tố nào là 'động nhất, cách mạng nhất' và là tiêu chuẩn phân biệt các thời đại kinh tế? Đồng thời, trong LLSX hiện đại, yếu tố nào có khả năng 'vượt trước' và thâm nhập vào mọi yếu tố của sản xuất?",
          options: [
            "Đối tượng lao động; và Công nghệ",
            "Phương tiện lao động; và Kỹ nghệ",
            "Công cụ lao động; và Khoa học",
            "Quan hệ sở hữu; và Kỹ thuật"
          ],
          correct: 2,
          whyCorrect:
            "Công cụ lao động ('khí quan' của bộ óc, tri thức được vật thể hóa) là yếu tố động nhất, cách mạng nhất trong LLSX, quyết định năng suất lao động và là tiêu chuẩn phân biệt các thời đại kinh tế (C. Mác). Trong LLSX hiện đại, KHOA HỌC đã trở thành lực lượng sản xuất trực tiếp, có khả năng phát triển 'vượt trước' và thâm nhập vào mọi yếu tố sản xuất.",
          whyWrong: {
            0: "Đối tượng lao động (tài nguyên, nguyên vật liệu) là cái bị tác động, không phải yếu tố cách mạng nhất; theo ngân hàng Ch.3 đáp án chuẩn là 'khoa học' chứ không chỉ 'công nghệ'.",
            1: "Phương tiện lao động (đường sá, kho bãi...) chỉ hỗ trợ cùng công cụ lao động, không trực tiếp quyết định bước nhảy năng suất như công cụ lao động.",
            3: "Quan hệ sở hữu thuộc kết cấu của Quan hệ sản xuất, không nằm trong Lực lượng sản xuất."
          }
        },
        {
          id: "c3-3",
          tag: "core",
          question:
            "Trong 3 mặt hợp thành kết cấu của Quan hệ sản xuất (hình thức xã hội của quá trình sản xuất), mặt nào giữ vai trò quyết định bản chất QHSX và là tiêu chuẩn quan trọng nhất phân biệt bản chất các chế độ xã hội? Mặt nào được ví là 'chất xúc tác' kinh tế?",
          options: [
            "Quan hệ tổ chức quản lý quyết định bản chất; Quan hệ sở hữu là 'chất xúc tác'",
            "Quan hệ về sở hữu đối với tư liệu sản xuất quyết định bản chất (tiêu chuẩn phân biệt chế độ xã hội); Quan hệ về phân phối sản phẩm lao động là 'chất xúc tác' kinh tế",
            "Quan hệ phân phối quyết định bản chất; Quan hệ tổ chức quản lý là 'chất xúc tác'",
            "Lực lượng sản xuất quyết định trực tiếp mọi mặt và là 'chất xúc tác' của QHSX"
          ],
          correct: 1,
          whyCorrect:
            "Đề cương chỉ rõ 3 mặt của QHSX: (1) Quan hệ sở hữu đối với TLSX giữ vai trò QUYẾT ĐỊNH bản chất, tính chất QHSX và các mặt khác (cũng là tiêu chuẩn phân biệt bản chất các chế độ xã hội); (2) Quan hệ tổ chức quản lý quyết định trực tiếp quy mô, tốc độ, hiệu quả; (3) Quan hệ phân phối sản phẩm là 'chất xúc tác' kinh tế thúc đẩy hoặc làm trì trệ sản xuất.",
          whyWrong: {
            0: "Đảo vai trò: quan hệ tổ chức quản lý quyết định quy mô, tốc độ, hiệu quả chứ không phải yếu tố quyết định bản chất chế độ xã hội.",
            2: "Quan hệ phân phối phụ thuộc vào quan hệ sở hữu (ai sở hữu TLSX sẽ chi phối phân phối), không phải yếu tố quyết định bản chất.",
            3: "Lực lượng sản xuất không nằm trong 3 mặt kết cấu của Quan hệ sản xuất."
          }
        },
        {
          id: "c3-4",
          tag: "core",
          question:
            "Theo Quy luật Quan hệ sản xuất phù hợp với trình độ phát triển của Lực lượng sản xuất (quy luật cơ bản nhất của phát triển xã hội), khẳng định nào sau đây là ĐÚNG?",
          options: [
            "QHSX luôn biến đổi nhanh hơn LLSX và quyết định sự ra đời của LLSX mới",
            "Chỉ khi QHSX lạc hậu ('đi sau') mới kìm hãm LLSX, còn QHSX 'vượt trước' càng xa càng thúc đẩy LLSX phát triển nhanh",
            "LLSX quyết định nội dung, tính chất và sự ra đời của QHSX mới; QHSX tác động trở lại (phù hợp thì thúc đẩy, không phù hợp dù 'đi sau' hay 'vượt trước' đều kìm hãm LLSX)",
            "LLSX là hình thức xã hội ổn định, còn QHSX là nội dung vật chất thường xuyên biến đổi"
          ],
          correct: 2,
          whyCorrect:
            "LLSX là nội dung vật chất năng động, cách mạng -> quyết định QHSX (hình thức xã hội tương đối ổn định). Khi QHSX phù hợp với trình độ phát triển của LLSX thì thúc đẩy LLSX; ngược lại, cả trường hợp QHSX lạc hậu ('đi sau') lẫn trường hợp có yếu tố 'vượt trước' giả tạo so với trình độ LLSX đều là không phù hợp và kìm hãm LLSX.",
          whyWrong: {
            0: "Hoàn toàn ngược: LLSX là yếu tố năng động, biến đổi trước và quyết định sự biến đổi của QHSX.",
            1: "Đây là bài học đắt giá từ Đại hội VI của Đảng (có trích trong Giáo trình tr. 50): QHSX đi quá xa ('vượt trước') so với trình độ LLSX cũng kìm hãm sản xuất nặng nề.",
            3: "Đảo ngược vai trò nội dung – hình thức: LLSX là nội dung vật chất, còn QHSX là hình thức xã hội."
          }
        },
        {
          id: "c3-5",
          tag: "note",
          question:
            "Theo mục *NOTE trong đề cương về Quy luật QHSX – LLSX trong xã hội XHCN và ý nghĩa phương pháp luận, nhận định nào là ĐÚNG?",
          options: [
            "Trong xã hội XHCN, quy luật QHSX phù hợp với trình độ LLSX tự động phát huy tác dụng, không bao giờ bị 'biến dạng'",
            "Đòi hỏi tất yếu thiết lập chế độ công hữu về TLSX chủ yếu và trình độ tự giác cao trong vận dụng (tránh 'biến dạng'); về phương pháp luận, muốn phát triển kinh tế phải bắt đầu từ phát triển LLSX (trước hết là người lao động và công cụ lao động)",
            "Muốn xóa bỏ QHSX cũ và lập QHSX mới chỉ cần ban hành sắc lệnh hành chính mà không cần căn cứ vào trình độ LLSX",
            "Trong xã hội XHCN, chế độ tư hữu tư bản chủ nghĩa về TLSX chủ yếu giữ vai trò thống trị tuyệt đối"
          ],
          correct: 1,
          whyCorrect:
            "Đề cương nhấn mạnh 2 điểm *NOTE: dưới CNXH phải thiết lập chế độ công hữu về TLSX chủ yếu và cần trình độ tự giác cao vì nếu nhận thức, vận dụng sai quy luật thì quan hệ biện chứng này có thể bị 'biến dạng'. Ý nghĩa PPL: muốn phát triển kinh tế phải bắt đầu từ phát triển LLSX (người lao động và công cụ lao động) và mọi sự thay đổi QHSX phải căn cứ vào trình độ LLSX.",
          whyWrong: {
            0: "Ngược với *NOTE đề cương: nếu chủ quan duy ý chí, vận dụng không đúng quy luật thì quan hệ LLSX – QHSX dưới CNXH vẫn bị 'biến dạng'.",
            2: "Xóa bỏ QHSX cũ bằng mệnh lệnh chủ quan bất chấp trình độ LLSX sẽ vi phạm quy luật khách quan và gây khủng hoảng.",
            3: "Xã hội XHCN lấy chế độ công hữu về các tư liệu sản xuất chủ yếu làm nền tảng, không phải chế độ tư hữu tư bản chủ nghĩa."
          }
        },
        {
          id: "c3-6",
          tag: "core",
          question:
            "Theo chủ nghĩa duy vật lịch sử, kết cấu của Cơ sở hạ tầng (CSHT) gồm 3 loại quan hệ sản xuất nào? Và trong Kiến trúc thượng tầng (KTTT) của xã hội có đối kháng giai cấp, bộ phận nào có quyền lực mạnh nhất?",
          options: [
            "CSHT gồm đường sá, điện nước, cầu cống; KTTT có quyền lực mạnh nhất là tôn giáo",
            "CSHT gồm QHSX thống trị (chi phối), QHSX tàn dư và QHSX mầm mống; KTTT có quyền lực mạnh nhất là Nhà nước",
            "CSHT gồm quan hệ sở hữu, quan hệ quản lý và quan hệ phân phối; KTTT có quyền lực mạnh nhất là đạo đức",
            "CSHT gồm LLSX, QHSX và dân số; KTTT có quyền lực mạnh nhất là nghệ thuật và triết học"
          ],
          correct: 1,
          whyCorrect:
            "Trong triết học, CSHT là toàn bộ những QHSX hợp thành cơ cấu kinh tế của xã hội, gồm: QHSX thống trị (đặc trưng và giữ địa vị chi phối), QHSX tàn dư (của xã hội cũ) và QHSX mầm mống (của xã hội tương lai). Trong KTTT của xã hội có đối kháng giai cấp, NHÀ NƯỚC là bộ phận có quyền lực mạnh nhất (công cụ quyền lực chính trị đặc biệt của giai cấp thống trị).",
          whyWrong: {
            0: "Đường sá, cầu cống là 'kết cấu hạ tầng kỹ thuật' theo nghĩa thông thường, KHÔNG phải khái niệm Cơ sở hạ tầng trong triết học Mác – Lênin.",
            2: "Sở hữu, quản lý, phân phối là 3 mặt bên trong một QHSX, không phải 3 bộ phận cấu trúc của CSHT (thống trị, tàn dư, mầm mống).",
            3: "LLSX và dân số không thuộc định nghĩa CSHT; nghệ thuật và triết học không nắm công cụ bạo lực, quyền lực mạnh nhất như Nhà nước."
          }
        },
        {
          id: "c3-7",
          tag: "core",
          question:
            "Khẳng định 'Cơ sở hạ tầng quyết định Kiến trúc thượng tầng' mang thực chất gì? Và khi cơ sở kinh tế thay đổi thì các bộ phận trong KTTT biến đổi ra sao?",
          options: [
            "Thực chất là quan hệ chính trị quyết định quan hệ kinh tế; toàn bộ KTTT lập tức bị xóa bỏ hoàn toàn không kế thừa gì",
            "Thực chất là quan hệ vật chất quyết định quan hệ tinh thần; 'cơ sở kinh tế thay đổi thì toàn bộ KTTT đồ sộ cũng bị đảo lộn ít nhiều nhanh chóng' (chính trị, luật pháp đổi nhanh; tôn giáo, nghệ thuật đổi chậm hơn và có kế thừa)",
            "Thực chất là quan hệ tinh thần quyết định quan hệ vật chất; tôn giáo và nghệ thuật thay đổi nhanh hơn chính trị",
            "Thực chất là quan hệ xã hội quyết định quan hệ kinh tế; KTTT không hề biến đổi khi CSHT thay đổi"
          ],
          correct: 1,
          whyCorrect:
            "CSHT là tổng hợp quan hệ vật chất (kinh tế), KTTT là hệ thống tư tưởng và thiết chế tinh thần – chính trị -> CSHT quyết định KTTT thực chất là QUAN HỆ VẬT CHẤT QUYẾT ĐỊNH QUAN HỆ TINH THẦN. Theo C. Mác, khi cơ sở kinh tế thay đổi thì toàn bộ KTTT bị đảo lộn; nhưng quá trình này phức tạp: chính trị, pháp luật đổi nhanh, còn tôn giáo, nghệ thuật đổi chậm hơn và vẫn kế thừa yếu tố cũ.",
          whyWrong: {
            0: "Đảo ngược vai trò quyết định (kinh tế quyết định chính trị) và phủ nhận tính kế thừa của KTTT.",
            2: "Quan hệ tinh thần quyết định vật chất là lập trường duy tâm; tôn giáo, nghệ thuật có tính bảo thủ, đổi chậm hơn chính trị và pháp luật.",
            3: "Khi CSHT thay đổi, sớm hay muộn KTTT nhất định phải biến đổi theo."
          }
        },
        {
          id: "c3-8",
          tag: "core",
          question:
            "Trong mối quan hệ biện chứng giữa CSHT và KTTT, nhiệm vụ bảo vệ, duy trì, củng cố lợi ích kinh tế của giai cấp thống trị thuộc về bộ phận nào? Và sự tác động trở lại của KTTT diễn ra theo mấy chiều?",
          options: [
            "Thuộc về Cơ sở hạ tầng; chỉ tác động theo một chiều tích cực là thúc đẩy kinh tế",
            "Thuộc về Lực lượng sản xuất; tác động ngẫu nhiên không theo quy luật",
            "Thuộc về Kiến trúc thượng tầng; tác động trở lại CSHT theo 2 chiều: cùng chiều (thúc đẩy CSHT phát triển) và ngược chiều (kìm hãm sự phát triển của CSHT)",
            "Thuộc về Quan hệ sản xuất tàn dư; luôn kìm hãm sự phát triển của mọi cơ sở hạ tầng"
          ],
          correct: 2,
          whyCorrect:
            "Chức năng xã hội cơ bản của KTTT (đặc biệt là nhà nước, pháp luật, hệ tư tưởng thống trị) là bảo vệ, duy trì, củng cố cơ sở hạ tầng sinh ra nó – tức bảo vệ lợi ích kinh tế của giai cấp thống trị. KTTT tác động trở lại CSHT theo 2 chiều: tác động cùng chiều với quy luật kinh tế khách quan sẽ thúc đẩy CSHT; tác động ngược chiều sẽ kìm hãm CSHT.",
          whyWrong: {
            0: "CSHT là cơ sở kinh tế cần được bảo vệ; KTTT không chỉ tác động tích cực mà còn có thể kìm hãm nếu phản động, lạc hậu.",
            1: "LLSX là sức sản xuất vật chất cải biến tự nhiên, không phải thiết chế tư tưởng – chính trị bảo vệ lợi ích giai cấp thống trị.",
            3: "QHSX tàn dư thuộc cơ sở hạ tầng cũ, không phải bộ phận có nhiệm vụ bảo vệ lợi ích của giai cấp thống trị đương thời."
          }
        },
        {
          id: "c3-9",
          tag: "note",
          question:
            "Theo mục *NOTE về đặc điểm tác động của quy luật CSHT – KTTT dưới chủ nghĩa xã hội và ý nghĩa phương pháp luận ở Việt Nam, khẳng định nào là ĐÚNG?",
          options: [
            "CSHT và KTTT XHCN tự phát hình thành ngay trong lòng chủ nghĩa tư bản mà không cần cách mạng xã hội chủ nghĩa",
            "Tuyệt đối hóa đổi mới chính trị trước, tách rời kinh tế khỏi chính trị sẽ giúp đổi mới nhanh hơn",
            "CSHT và KTTT XHCN không hình thành tự phát, phải xóa bỏ CSHT cũ qua cách mạng XHCN và xây dựng từng bước; Việt Nam chủ trương đổi mới toàn diện kinh tế và từng bước đổi mới chính trị",
            "Việt Nam chủ trương chỉ đổi mới kinh tế và hoàn toàn giữ nguyên hệ thống chính trị không đổi mới"
          ],
          correct: 2,
          whyCorrect:
            "Mục *NOTE đề cương chỉ rõ: dưới CNXH, CSHT và KTTT không hình thành tự phát mà phải thông qua cách mạng XHCN xóa bỏ CSHT cũ, tiến hành xây dựng từng bước với quy mô thích hợp và dần loại trừ đối kháng xã hội. Vận dụng đúng mối quan hệ biện chứng kinh tế – chính trị, Việt Nam chủ trương ĐỔI MỚI TOÀN DIỆN KINH TẾ và TỪNG BƯỚC ĐỔI MỚI CHÍNH TRỊ.",
          whyWrong: {
            0: "CSHT và KTTT XHCN không thể hình thành tự phát trong lòng CNTB mà đòi hỏi tất yếu cuộc cách mạng XHCN.",
            1: "Tuyệt đối hóa kinh tế hay chính trị, hoặc tách rời chúng đều là sai lầm phương pháp luận nghiêm trọng.",
            3: "Đảng ta không hề 'không đổi mới chính trị', mà chủ trương đổi mới từng bước, thận trọng, vững chắc gắn với đổi mới kinh tế."
          }
        }
      ]
    },
    {
      id: "p7",
      code: "PHẦN 7 • CHƯƠNG 3 (MỞ RỘNG NGÂN HÀNG CH.3)",
      title: "Hình thái KT-XH, Giai cấp, Nhà nước, Ý thức XH & Con người",
      description:
        "Tổng hợp toàn bộ kiến thức còn lại xuất hiện trong ngân hàng trắc nghiệm Chương 3: Tồn tại xã hội, Hình thái KT-XH, Giai cấp – Cách mạng, Nhà nước – Dân tộc, Lãnh tụ, Ý thức xã hội và Bản chất con người.",
      notice:
        "Phần này không có trong file Đề cương Word nhưng có trọn vẹn 15+ câu trong file 'Ôn Tập Trắc Nghiệm Chương 3.pdf' — rất cần ôn để không bị mất điểm nếu đề thi ra phủ rộng Chương 3.",
      cheatsheet: [
        "Cơ sở tồn tại & phát triển xã hội: SẢN XUẤT VÀ TÁI SẢN XUẤT RA ĐỜI SỐNG HIỆN THỰC. Yếu tố tạo thành toàn bộ sinh hoạt vật chất của TTXH: PHƯƠNG THỨC SẢN XUẤT VẬT CHẤT. Tiêu chí quan trọng nhất đánh giá trình độ phát triển xã hội: NĂNG SUẤT LAO ĐỘNG XÃ HỘI.",
        "Hình thái KT-XH gồm 3 bộ phận cơ bản: LLSX, QHSX và KTTT. Quá trình 'lịch sử – tự nhiên' nghĩa là tuân theo QUY LUẬT KHÁCH QUAN CỦA XÃ HỘI. Học thuyết này giải quyết khoa học việc phân loại chế độ xã hội và PHÂN KỲ LỊCH SỬ.",
        "Giai cấp: Nguyên nhân sâu xa = 'của dư' tương đối; Nguyên nhân TRỰC TIẾP = chế độ SỞ HỮU TƯ NHÂN về TLSX. Dấu hiệu chủ yếu quy định địa vị giai cấp = QUAN HỆ SẢN XUẤT. Nguyên nhân TRỰC TIẾP dẫn đến cách mạng xã hội = ĐẤU TRANH GIAI CẤP.",
        "Nhà nước: Tây Âu trung cổ là nhà nước phong kiến PHÂN QUYỀN (cát cứ địa phương). Nhà nước tự tiêu vong khi NHÀ NƯỚC VÔ SẢN ĐÃ HOÀN THÀNH CHỨC NĂNG của mình.",
        "Dân tộc châu Á hình thành sớm KHÔNG gắn liền với CHỦ NGHĨA TƯ BẢN. Tuyệt đối hóa vai trò lãnh tụ dẫn đến TỆ SÙNG BÁI CÁ NHÂN.",
        "Ý thức xã hội: TÂM LÝ XÃ HỘI nảy sinh trực tiếp từ tồn tại xã hội. Con người: LAO ĐỘNG là điều kiện tiên quyết, chủ yếu quyết định sự hình thành và phát triển con người cả về sinh vật lẫn xã hội."
      ],
      questions: [
        {
          id: "c3-10",
          tag: "extra",
          question:
            "Theo chủ nghĩa duy vật lịch sử, (1) cơ sở tồn tại và phát triển của xã hội loài người, (2) yếu tố tạo thành toàn bộ sinh hoạt vật chất của tồn tại xã hội, và (3) tiêu chí quan trọng nhất đánh giá trình độ phát triển của xã hội lần lượt là gì?",
          options: [
            "(1) Sáng tạo giá trị tinh thần; (2) Điều kiện tự nhiên; (3) Tổng sản phẩm quốc nội (GDP)",
            "(1) Sản xuất và tái sản xuất ra đời sống hiện thực; (2) Phương thức sản xuất vật chất; (3) Năng suất lao động xã hội",
            "(1) Chế tạo tư liệu sinh hoạt; (2) Dân số và kết cấu dân số; (3) Thu nhập bình quân đầu người",
            "(1) Sản xuất tư liệu tiêu dùng; (2) Tài nguyên thiên nhiên; (3) Chỉ số phát triển con người (HDI)"
          ],
          correct: 1,
          whyCorrect:
            "(1) Sản xuất xã hội – tức sản xuất và tái sản xuất ra đời sống hiện thực là cơ sở tồn tại và phát triển xã hội. (2) Trong tồn tại xã hội (PTSX, điều kiện tự nhiên, dân số), Phương thức sản xuất vật chất là yếu tố cơ bản tạo thành toàn bộ sinh hoạt vật chất. (3) Năng suất lao động xã hội là tiêu chí quan trọng nhất phản ánh trình độ LLSX và sự phát triển xã hội.",
          whyWrong: {
            0: "Sáng tạo tinh thần phụ thuộc vào sản xuất vật chất; điều kiện tự nhiên chỉ là yếu tố thường xuyên cần thiết, không quyết định sinh hoạt vật chất như PTSX; GDP không phản ánh đầy đủ trình độ LLSX bằng năng suất lao động xã hội.",
            2: "Chế tạo tư liệu sinh hoạt chỉ là một phần của sản xuất vật chất; dân số không phải yếu tố tạo thành toàn bộ sinh hoạt vật chất.",
            3: "Tài nguyên thiên nhiên chỉ là tiền đề tự nhiên, còn HDI là chỉ số tổng hợp hiện đại chứ không phải tiêu chí cốt lõi trong nguyên lý CNDVLS."
          }
        },
        {
          id: "c3-11",
          tag: "extra",
          question:
            "Theo chủ nghĩa duy vật lịch sử, một Hình thái kinh tế – xã hội ở bất kỳ giai đoạn nào đều gồm 03 bộ phận cơ bản nào? Và học thuyết này đã giải quyết một cách khoa học hai vấn đề gì?",
          options: [
            "Gồm LLSX, QHSX và Cơ sở hạ tầng; giải quyết vấn đề phân chia giai cấp và tổ chức nhà nước",
            "Gồm LLSX, QHSX và Kiến trúc thượng tầng; giải quyết vấn đề phân loại các chế độ xã hội và phân kỳ lịch sử",
            "Gồm Tồn tại xã hội, Ý thức xã hội và Dân số; giải quyết vấn đề tiến trình lịch sử và mô hình kinh tế",
            "Gồm LLSX, Hạ tầng cơ sở và Kết cấu hạ tầng; giải quyết vấn đề đấu tranh giai cấp và tôn giáo"
          ],
          correct: 1,
          whyCorrect:
            "Cấu trúc của một Hình thái kinh tế – xã hội gồm 3 bộ phận cơ bản: Lực lượng sản xuất, Quan hệ sản xuất (hợp thành cơ sở hạ tầng) và Kiến trúc thượng tầng. Lịch sử là tiến trình nối tiếp nhau của các hình thái KT-XH; học thuyết này giải quyết khoa học việc phân loại các chế độ xã hội và PHÂN KỲ LỊCH SỬ.",
          whyWrong: {
            0: "QHSX hợp thành CSHT nên liệt kê 'QHSX và CSHT' bị trùng lặp và thiếu Kiến trúc thượng tầng.",
            2: "TTXH, YTXH và dân số không phải 3 bộ phận cấu thành chuẩn của phạm trù Hình thái kinh tế – xã hội.",
            3: "'Hạ tầng cơ sở' và 'kết cấu hạ tầng' là thuật ngữ kinh tế – kỹ thuật, không nằm trong 3 bộ phận cấu trúc hình thái KT-XH."
          }
        },
        {
          id: "c3-12",
          tag: "extra",
          question:
            "Luận điểm kinh điển của C. Mác: 'Sự phát triển của những hình thái kinh tế – xã hội là một quá trình lịch sử – tự nhiên' có nghĩa là các giai đoạn phát triển của xã hội đều tuân theo:",
          options: [
            "Quy luật phát triển thuần túy của giới tự nhiên sinh học",
            "Quy luật chủ quan do ý muốn của các vĩ nhân, lãnh tụ đặt ra",
            "Quy luật khách quan của xã hội (không phụ thuộc vào ý muốn chủ quan của con người)",
            "Quy luật chuyển hóa ngẫu nhiên không thể nhận thức được của sự vật"
          ],
          correct: 2,
          whyCorrect:
            "Khẳng định sự phát triển các hình thái KT-XH là 'quá trình lịch sử – tự nhiên' nhấn mạnh tính tất yếu, khách quan: sự thay thế các hình thái diễn ra theo những QUY LUẬT KHÁCH QUAN CỦA XÃ HỘI (trước hết là quy luật LLSX–QHSX và CSHT–KTTT), tương tự tính khách quan của quy luật tự nhiên, không phụ thuộc ý muốn chủ quan.",
          whyWrong: {
            0: "Không được đồng nhất quy luật xã hội với quy luật sinh học thuần túy (đó là sai lầm của chủ nghĩa Đácuyn xã hội bị Lênin phê phán).",
            1: "Coi lịch sử tuân theo ý muốn chủ quan của vĩ nhân là quan điểm duy tâm lịch sử.",
            3: "Quy luật khách quan của xã hội mang tính tất yếu và con người hoàn toàn có khả năng nhận thức, vận dụng được."
          }
        },
        {
          id: "c3-13",
          tag: "extra",
          question:
            "Theo chủ nghĩa duy vật lịch sử, (1) nguyên nhân TRỰC TIẾP dẫn đến sự ra đời giai cấp, (2) dấu hiệu chủ yếu quy định địa vị kinh tế – xã hội của các giai cấp, và (3) nguyên nhân TRỰC TIẾP dẫn đến cách mạng xã hội lần lượt là gì?",
          options: [
            "(1) Xuất hiện 'của dư' tương đối; (2) Kiến trúc thượng tầng; (3) Xung đột kinh tế",
            "(1) Xuất hiện chế độ sở hữu tư nhân về tư liệu sản xuất; (2) Các mối quan hệ kinh tế – vật chất trong một Quan hệ sản xuất; (3) Đấu tranh giai cấp",
            "(1) Phân hóa giàu nghèo sâu sắc; (2) Lực lượng sản xuất; (3) Mâu thuẫn chính trị",
            "(1) Chênh lệch khả năng kinh tế; (2) Tồn tại xã hội; (3) Mâu thuẫn xã hội chung chung"
          ],
          correct: 1,
          whyCorrect:
            "(1) 'Của dư' tương đối là nguyên nhân SÂU XA, còn sự ra đời của chế độ SỞ HỮU TƯ NHÂN về TLSX là nguyên nhân TRỰC TIẾP sinh ra giai cấp. (2) Theo định nghĩa giai cấp của Lênin, dấu hiệu chủ yếu quy định địa vị giai cấp là vị trí trong một hệ thống QUAN HỆ SẢN XUẤT (sở hữu, quản lý, phân phối). (3) Mâu thuẫn LLSX–QHSX là nguyên nhân sâu xa, còn ĐẤU TRANH GIAI CẤP là nguyên nhân TRỰC TIẾP làm bùng nổ cách mạng xã hội.",
          whyWrong: {
            0: "Nhầm giữa nguyên nhân sâu xa ('của dư' tương đối) với nguyên nhân trực tiếp ra đời giai cấp; địa vị giai cấp được quy định trước hết ở QHSX chứ không phải KTTT.",
            2: "Phân hóa giàu nghèo là hệ quả chứ không phải nguyên nhân trực tiếp đầu tiên; LLSX không quy định trực tiếp địa vị giai cấp như QHSX.",
            3: "Chênh lệch khả năng cá nhân không tự nó đẻ ra giai cấp nếu không có chế độ tư hữu TLSX; 'mâu thuẫn xã hội' quá chung chung, chưa chỉ đúng nguyên nhân trực tiếp là đấu tranh giai cấp."
          }
        },
        {
          id: "c3-14",
          tag: "extra",
          question:
            "Về Nhà nước theo quan điểm của chủ nghĩa Mác – Lênin: hình thức nhà nước mà quyền lực bị phân tán cho nhiều lãnh chúa cát cứ địa phương ở phương Tây thời Trung cổ gọi là gì? Và nhà nước sẽ 'tự tiêu vong' khi nào?",
          options: [
            "Nhà nước phong kiến tập quyền; tự tiêu vong khi chủ nghĩa tư bản hoàn thành sứ mệnh lịch sử",
            "Chế độ quân chủ lập hiến; tự tiêu vong khi nền kinh tế phát triển đến trình độ cao nhất",
            "Nhà nước phong kiến phân quyền; tự tiêu vong khi nhà nước vô sản đã hoàn thành chức năng lịch sử của mình",
            "Chế độ cộng hòa đại nghị; tự tiêu vong ngay khi thiết lập trật tự xã hội mới sau cách mạng"
          ],
          correct: 2,
          whyCorrect:
            "Khác với phương Đông (phong kiến tập quyền), phương Tây thời trung cổ phổ biến mô hình NHÀ NƯỚC PHONG KIẾN PHÂN QUYỀN (lãnh chúa cát cứ địa phương). Là một phạm trù lịch sử, nhà nước không bị 'xóa bỏ' tùy tiện mà sẽ TỰ TIÊU VONG khi nhà nước vô sản hoàn thành chức năng lịch sử của mình (xóa bỏ triệt để sự phân chia, đối kháng giai cấp trong xã hội cộng sản).",
          whyWrong: {
            0: "Nhà nước phong kiến tập quyền là đặc trưng phương Đông; sau CNTB vẫn cần nhà nước chuyên chính vô sản trong thời kỳ quá độ nên nhà nước chưa thể tự tiêu vong ngay.",
            1: "Quân chủ lập hiến là hình thức nhà nước tư sản cận – hiện đại; chỉ kinh tế phát triển mà còn đối kháng giai cấp thì nhà nước vẫn tồn tại.",
            3: "Cộng hòa đại nghị là hình thức nhà nước tư sản; sau cách mạng vô sản nhà nước chuyên chính vô sản phải tiếp tục tồn tại để thực hiện chức năng cải tạo và xây dựng xã hội mới."
          }
        },
        {
          id: "c3-15",
          tag: "extra",
          question:
            "Theo Triết học Mác – Lênin, sự hình thành dân tộc ở châu Á (phương Đông) không gắn liền với sự phát triển của chế độ nào? Và trong mối quan hệ giữa quần chúng nhân dân với lãnh tụ, nếu tuyệt đối hóa vai trò của lãnh tụ sẽ dẫn đến hệ quả nào?",
          options: [
            "Không gắn liền với xã hội phong kiến; tuyệt đối hóa lãnh tụ dẫn đến đề cao quá mức vai trò nhân dân",
            "Không gắn liền với chủ nghĩa tư bản; tuyệt đối hóa vai trò lãnh tụ sẽ dẫn đến tệ sùng bái cá nhân",
            "Không gắn liền với chế độ chiếm hữu nô lệ; tuyệt đối hóa lãnh tụ dẫn đến ảo tưởng sức mạnh của dân",
            "Không gắn liền với chủ nghĩa xã hội; tuyệt đối hóa lãnh tụ dẫn đến thần thánh hóa quần chúng"
          ],
          correct: 1,
          whyCorrect:
            "Ở châu Âu, dân tộc hình thành gắn liền với sự phát triển của chủ nghĩa tư bản; trái lại, ở châu Á (phương Đông), dân tộc hình thành rất sớm từ yêu cầu trị thủy, chống ngoại xâm và bảo vệ cộng đồng nên KHÔNG gắn liền với chủ nghĩa tư bản. Trong lịch sử, quần chúng nhân dân là lực lượng quyết định; nếu tuyệt đối hóa vai trò lãnh tụ sẽ dẫn đến TỆ SÙNG BÁI CÁ NHÂN.",
          whyWrong: {
            0: "Nhiều dân tộc phương Đông hình thành ngay từ thời tiền phong kiến và phong kiến; tuyệt đối hóa lãnh tụ sẽ hạ thấp chứ không đề cao vai trò nhân dân.",
            2: "Chiếm hữu nô lệ không phải mốc phân biệt sự hình thành dân tộc Âu – Á như CNTB; ảo tưởng sức mạnh của dân là thái cực ngược lại.",
            3: "Dân tộc châu Á hình thành hàng nghìn năm trước khi có CNXH; tuyệt đối hóa lãnh tụ là thần thánh hóa cá nhân lãnh tụ chứ không phải quần chúng."
          }
        },
        {
          id: "c3-16",
          tag: "extra",
          question:
            "Trong kết cấu của Ý thức xã hội, yếu tố nào nảy sinh trực tiếp từ tồn tại xã hội và phản ánh tồn tại xã hội ở những giai đoạn phát triển nhất định? Đồng thời, yếu tố nào là điều kiện tiên quyết, chủ yếu quyết định sự hình thành và phát triển của con người cả về sinh vật lẫn xã hội?",
          options: [
            "Tâm lý cá nhân; và Suy nghĩ",
            "Học thuyết xã hội; và Giao tiếp",
            "Tâm lý xã hội; và Lao động",
            "Tư tưởng đạo đức; và Nhận thức"
          ],
          correct: 2,
          whyCorrect:
            "TÂM LÝ XÃ HỘI (tình cảm, tập quán, thói quen, truyền thống, ước muốn...) hình thành tự phát, nảy sinh trực tiếp từ tồn tại xã hội và phản ánh tồn tại xã hội ở từng giai đoạn. Về con người, LAO ĐỘNG sản xuất là điều kiện tiên quyết, chủ yếu quyết định sự hình thành và phát triển con người cả về mặt sinh học (bàn tay, bộ óc, dáng đi) lẫn mặt xã hội (ngôn ngữ, ý thức, các quan hệ xã hội).",
          whyWrong: {
            0: "Tâm lý cá nhân chỉ thuộc riêng một người, không phản ánh trình độ ý thức xã hội; suy nghĩ là hệ quả sau khi có bộ óc và lao động.",
            1: "Học thuyết xã hội (hệ tư tưởng) là trình độ lý luận tự giác do các nhà tư tưởng khái quát, không nảy sinh tự phát trực tiếp như tâm lý xã hội; giao tiếp nảy sinh từ nhu cầu lao động.",
            3: "Tư tưởng đạo đức là một hình thái ý thức xã hội cụ thể; nhận thức hình thành và phát triển trên nền tảng thực tiễn lao động."
          }
        }
      ]
    }
  ];

  /* ==========================================================================
     TRẠNG THÁI ỨNG DỤNG & QUẢN LÝ LƯU TRỮ (LOCALSTORAGE AN TOÀN)
     ========================================================================== */

  const state = {
    currentSectionId: null,
    activeQuestions: [],
    lastWrongQuestions: [],
    currentIndex: 0,
    answers: {},
    isRetryWrongMode: false,
    reviewFilter: "all",
    progress: loadProgress()
  };

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};

      const clean = {};
      Object.keys(parsed).forEach((key) => {
        const entry = parsed[key];
        if (
          entry &&
          typeof entry.bestScore === "number" &&
          Number.isFinite(entry.bestScore) &&
          typeof entry.bestCorrect === "number" &&
          typeof entry.total === "number" &&
          entry.total > 0
        ) {
          clean[key] = entry;
        }
      });
      return clean;
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage ở chế độ riêng tư/file://
    }
  }

  /* ==========================================================================
     TIỆN ÍCH AN TOÀN
     ========================================================================== */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getSectionById(id) {
    return QUIZ_DATA.find((sec) => sec.id === id) || null;
  }

  /* ==========================================================================
     KHỞI TẠO & GẮN DOM
     ========================================================================== */

  function init() {
    const els = {
      viewHome: document.getElementById("view-home"),
      viewQuiz: document.getElementById("view-quiz"),
      viewReview: document.getElementById("view-review"),
      btnHomeLogo: document.getElementById("btn-home-logo"),
      btnBackHome: document.getElementById("btn-back-home"),
      btnResetProgress: document.getElementById("btn-reset-progress"),
      statTotalQuestions: document.getElementById("stat-total-questions"),
      statCompletedSections: document.getElementById("stat-completed-sections"),
      chkPriorityOnly: document.getElementById("chk-priority-only"),
      chkShuffle: document.getElementById("chk-shuffle"),
      sectionsGrid: document.getElementById("sections-grid"),

      quizSectionCode: document.getElementById("quiz-section-code"),
      quizSectionTitle: document.getElementById("quiz-section-title"),
      quizProgressText: document.getElementById("quiz-progress-text"),
      quizProgressBar: document.getElementById("quiz-progress-bar"),
      btnToggleCheatsheet: document.getElementById("btn-toggle-cheatsheet"),
      cheatsheetBox: document.getElementById("cheatsheet-box"),
      cheatsheetList: document.getElementById("cheatsheet-list"),
      qNumber: document.getElementById("q-number"),
      qTag: document.getElementById("q-tag"),
      qText: document.getElementById("q-text"),
      qOptions: document.getElementById("q-options"),
      btnPrev: document.getElementById("btn-prev"),
      btnNext: document.getElementById("btn-next"),
      btnSubmit: document.getElementById("btn-submit"),
      navAnsweredCount: document.getElementById("nav-answered-count"),
      navTotalCount: document.getElementById("nav-total-count"),
      questionNavigator: document.getElementById("question-navigator"),

      reviewSectionCode: document.getElementById("review-section-code"),
      reviewSectionTitle: document.getElementById("review-section-title"),
      reviewVerdict: document.getElementById("review-verdict"),
      resScore: document.getElementById("res-score"),
      resCorrect: document.getElementById("res-correct"),
      resWrong: document.getElementById("res-wrong"),
      resBlank: document.getElementById("res-blank"),
      btnRetryWrong: document.getElementById("btn-retry-wrong"),
      btnRetrySection: document.getElementById("btn-retry-section"),
      btnReviewHome: document.getElementById("btn-review-home"),
      reviewList: document.getElementById("review-list"),
      filterTabs: Array.from(document.querySelectorAll(".filter-tab"))
    };

    function getFilteredQuestions(section) {
      if (!section) return [];
      const priorityOnly = Boolean(els.chkPriorityOnly && els.chkPriorityOnly.checked);
      if (!priorityOnly) return section.questions;
      return section.questions.filter((q) => Boolean(TAG_META[q.tag] && TAG_META[q.tag].priority));
    }

    function showView(viewName) {
      els.viewHome.classList.toggle("hidden", viewName !== "home");
      els.viewQuiz.classList.toggle("hidden", viewName !== "quiz");
      els.viewReview.classList.toggle("hidden", viewName !== "review");
      els.btnBackHome.classList.toggle("hidden", viewName === "home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    /* ---------------- MÀN HÌNH 1: TRANG CHỦ ---------------- */

    function renderHome() {
      let totalVisibleQuestions = 0;
      let completedCount = 0;

      els.sectionsGrid.innerHTML = "";

      QUIZ_DATA.forEach((sec) => {
        const questions = getFilteredQuestions(sec);
        totalVisibleQuestions += questions.length;
        const saved = state.progress[sec.id];
        if (saved) completedCount++;

        const card = document.createElement("article");
        card.className = "section-card";

        const bestText = saved
          ? `Điểm cao nhất: <strong>${saved.bestScore.toFixed(1)}/10</strong> (${saved.bestCorrect}/${saved.total} câu)`
          : "Chưa làm phần này";

        const disabledAttr = questions.length === 0 ? "disabled" : "";
        const btnText =
          questions.length === 0
            ? "Không có câu trọng tâm"
            : saved
              ? `Ôn lại (${questions.length} câu)`
              : `Bắt đầu ôn (${questions.length} câu)`;

        card.innerHTML = `
          <div>
            <div class="section-card-head">
              <span class="section-kicker">${escapeHtml(sec.code)}</span>
              <span class="tag ${questions.length > 0 ? "tag-core" : "tag-notexam"}">${questions.length} câu</span>
            </div>
            <h3>${escapeHtml(sec.title)}</h3>
            <p class="section-desc">${escapeHtml(sec.description)}</p>
          </div>
          <div class="section-notice">${escapeHtml(sec.notice)}</div>
          <div class="section-card-foot">
            <span class="best-score">${bestText}</span>
            <button type="button" class="btn btn-primary btn-start-sec" data-id="${escapeHtml(sec.id)}" ${disabledAttr}>
              ${escapeHtml(btnText)}
            </button>
          </div>
        `;

        els.sectionsGrid.appendChild(card);
      });

      els.statTotalQuestions.textContent = String(totalVisibleQuestions);
      els.statCompletedSections.textContent = `${completedCount}/${QUIZ_DATA.length}`;

      els.sectionsGrid.querySelectorAll(".btn-start-sec").forEach((btn) => {
        btn.addEventListener("click", () => {
          startSection(btn.dataset.id, null);
        });
      });

      showView("home");
    }

    /* ---------------- MÀN HÌNH 2: LÀM BÀI ---------------- */

    function startSection(sectionId, customQuestions) {
      const sec = getSectionById(sectionId);
      if (!sec) return;

      const baseQuestions = Array.isArray(customQuestions)
        ? customQuestions.slice()
        : getFilteredQuestions(sec).slice();

      if (baseQuestions.length === 0) return;

      state.currentSectionId = sectionId;
      state.isRetryWrongMode = Array.isArray(customQuestions);
      state.activeQuestions = els.chkShuffle.checked ? shuffleArray(baseQuestions) : baseQuestions;
      state.currentIndex = 0;
      state.answers = {};

      els.quizSectionCode.textContent = state.isRetryWrongMode
        ? `${sec.code} • ÔN LẠI CÂU SAI`
        : sec.code;
      els.quizSectionTitle.textContent = sec.title;

      els.cheatsheetBox.classList.add("hidden");
      els.btnToggleCheatsheet.textContent = "📌 Xem ghi chú trọng tâm phần này";
      els.cheatsheetList.innerHTML = "";
      sec.cheatsheet.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        els.cheatsheetList.appendChild(li);
      });

      renderQuestion();
      renderNavigator();
      showView("quiz");
    }

    function renderQuestion() {
      const total = state.activeQuestions.length;
      if (total === 0) return;

      const q = state.activeQuestions[state.currentIndex];
      const tagInfo = TAG_META[q.tag] || TAG_META.core;

      els.qNumber.textContent = `Câu ${state.currentIndex + 1} / ${total}`;
      els.quizProgressText.textContent = `Câu ${state.currentIndex + 1} / ${total}`;
      els.quizProgressBar.style.width = `${((state.currentIndex + 1) / total) * 100}%`;

      els.qTag.textContent = tagInfo.label;
      els.qTag.className = `tag ${tagInfo.className}`;
      els.qText.textContent = q.question;

      const selectedIdx = state.answers[q.id];
      els.qOptions.innerHTML = "";

      q.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = selectedIdx === idx ? "option-btn selected" : "option-btn";

        const letterSpan = document.createElement("span");
        letterSpan.className = "option-letter";
        letterSpan.textContent = LETTERS[idx] || String(idx + 1);

        const textSpan = document.createElement("span");
        textSpan.textContent = optText;

        btn.appendChild(letterSpan);
        btn.appendChild(textSpan);

        btn.addEventListener("click", () => {
          state.answers[q.id] = idx;
          renderQuestion();
          renderNavigator();
        });

        els.qOptions.appendChild(btn);
      });

      els.btnPrev.disabled = state.currentIndex === 0;
      els.btnNext.disabled = state.currentIndex >= total - 1;
    }

    function renderNavigator() {
      const total = state.activeQuestions.length;
      const answeredCount = state.activeQuestions.filter(
        (q) => state.answers[q.id] !== undefined
      ).length;

      els.navAnsweredCount.textContent = String(answeredCount);
      els.navTotalCount.textContent = String(total);
      els.questionNavigator.innerHTML = "";

      state.activeQuestions.forEach((q, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = String(idx + 1);
        btn.className = "nav-item";
        if (state.answers[q.id] !== undefined) btn.classList.add("answered");
        if (idx === state.currentIndex) btn.classList.add("current");

        btn.addEventListener("click", () => {
          state.currentIndex = idx;
          renderQuestion();
          renderNavigator();
        });

        els.questionNavigator.appendChild(btn);
      });
    }

    /* ---------------- MÀN HÌNH 3: CHẤM ĐIỂM & REVIEW ---------------- */

    function submitQuiz() {
      const total = state.activeQuestions.length;
      if (total === 0) return;

      const unanswered = state.activeQuestions.filter(
        (q) => state.answers[q.id] === undefined
      ).length;

      if (unanswered > 0) {
        const ok = window.confirm(
          `Bạn còn ${unanswered}/${total} câu chưa chọn đáp án. Bạn có chắc chắn muốn nộp bài để xem Review ngay không?`
        );
        if (!ok) return;
      }

      let correctCount = 0;
      let wrongCount = 0;
      let blankCount = 0;
      const wrongQuestions = [];

      state.activeQuestions.forEach((q) => {
        const userAns = state.answers[q.id];
        if (userAns === undefined) {
          blankCount++;
          wrongQuestions.push(q);
        } else if (userAns === q.correct) {
          correctCount++;
        } else {
          wrongCount++;
          wrongQuestions.push(q);
        }
      });

      state.lastWrongQuestions = wrongQuestions;
      const score = (correctCount / total) * 10;

      if (!state.isRetryWrongMode) {
        const prev = state.progress[state.currentSectionId];
        if (!prev || score >= prev.bestScore) {
          state.progress[state.currentSectionId] = {
            bestScore: score,
            bestCorrect: correctCount,
            total
          };
          saveProgress();
        }
      }

      const sec = getSectionById(state.currentSectionId);
      els.reviewSectionCode.textContent = state.isRetryWrongMode
        ? `${sec.code} • KẾT QUẢ ÔN LẠI CÂU SAI`
        : `${sec.code} • KẾT QUẢ REVIEW`;
      els.reviewSectionTitle.textContent = sec.title;

      els.resScore.textContent = score.toFixed(1);
      els.resCorrect.textContent = String(correctCount);
      els.resWrong.textContent = String(wrongCount);
      els.resBlank.textContent = String(blankCount);

      if (score === 10) {
        els.reviewVerdict.textContent =
          "Xuất sắc! Bạn đã nắm chắc 100% kiến thức phần này và không bị mắc bẫy ở câu nào.";
      } else if (score >= 8) {
        els.reviewVerdict.textContent = `Rất tốt! Bạn sai/bỏ trống ${wrongCount + blankCount} câu. Hãy lọc 'Chỉ xem câu SAI & bỏ trống' bên dưới để bịt nốt lỗ hổng kiến thức.`;
      } else if (score >= 5) {
        els.reviewVerdict.textContent = `Mức khá – trung bình. Bạn đang sai/bỏ trống ${wrongCount + blankCount} câu. Đọc kỹ phần giải thích đúng/sai và bấm 'Làm lại riêng các câu sai' nhé!`;
      } else {
        els.reviewVerdict.textContent = `Cần ôn kỹ lại phần này (sai/bỏ trống ${wrongCount + blankCount}/${total} câu). Hãy xem lại Ghi chú trọng tâm và đọc phân tích từng phương án bên dưới.`;
      }

      if (wrongQuestions.length > 0) {
        els.btnRetryWrong.classList.remove("hidden");
        els.btnRetryWrong.textContent = `🔁 Làm lại riêng ${wrongQuestions.length} câu sai / bỏ trống`;
      } else {
        els.btnRetryWrong.classList.add("hidden");
      }

      state.reviewFilter = "all";
      els.filterTabs.forEach((t) => {
        t.classList.toggle("active", t.dataset.filter === "all");
      });

      renderReviewList();
      showView("review");
    }

    function renderReviewList() {
      els.reviewList.innerHTML = "";
      let renderedCount = 0;

      state.activeQuestions.forEach((q, idx) => {
        const userAns = state.answers[q.id];
        const isCorrect = userAns === q.correct;

        if (state.reviewFilter === "wrong" && isCorrect) return;
        if (state.reviewFilter === "correct" && !isCorrect) return;

        renderedCount++;
        const tagInfo = TAG_META[q.tag] || TAG_META.core;

        const optionsHtml = q.options
          .map((opt, optIdx) => {
            let cls = "rev-opt";
            let suffix = "";
            if (optIdx === q.correct) {
              cls += " opt-right";
              suffix = userAns === optIdx ? "  ✓ (Bạn chọn đúng)" : "  ✓ (Đáp án đúng)";
            } else if (userAns === optIdx) {
              cls += " opt-user-wrong";
              suffix = "  ✗ (Bạn đã chọn)";
            }
            return `<div class="${cls}"><strong>${LETTERS[optIdx]}.</strong> ${escapeHtml(opt)}${suffix}</div>`;
          })
          .join("");

        const wrongReasonsHtml = q.options
          .map((_, optIdx) => {
            if (optIdx === q.correct) return "";
            const reason =
              (q.whyWrong && q.whyWrong[optIdx]) ||
              "Phương án này không phù hợp với nội dung giáo trình.";
            return `<li><strong>Phương án ${LETTERS[optIdx]} sai vì:</strong> ${escapeHtml(reason)}</li>`;
          })
          .join("");

        const statusBadge = isCorrect
          ? `<span class="status-pill status-correct">✓ Chính xác</span>`
          : userAns === undefined
            ? `<span class="status-pill status-wrong">! Bỏ trống (Chưa chọn)</span>`
            : `<span class="status-pill status-wrong">✗ Sai (Chọn ${LETTERS[userAns]} – Đúng là ${LETTERS[q.correct]})</span>`;

        const item = document.createElement("article");
        item.className = `review-item ${isCorrect ? "is-correct" : "is-wrong"}`;
        item.innerHTML = `
          <div class="review-item-head">
            <div>
              <strong>Câu ${idx + 1}</strong>
              <span class="tag ${tagInfo.className}" style="margin-left: 8px;">${escapeHtml(tagInfo.label)}</span>
            </div>
            ${statusBadge}
          </div>
          <p class="review-q-text">${escapeHtml(q.question)}</p>
          <div class="review-options">${optionsHtml}</div>
          <div class="explain-box explain-right">
            <h5>✅ Tại sao đáp án ${LETTERS[q.correct]} là ĐÚNG:</h5>
            <p>${escapeHtml(q.whyCorrect)}</p>
          </div>
          <div class="explain-box explain-wrong">
            <h5>❌ Tại sao các đáp án còn lại đều SAI:</h5>
            <ul>${wrongReasonsHtml}</ul>
          </div>
        `;

        els.reviewList.appendChild(item);
      });

      if (renderedCount === 0) {
        els.reviewList.innerHTML = `
          <div class="empty-state">
            Không có câu hỏi nào thuộc nhóm bộ lọc này.
          </div>
        `;
      }
    }

    /* ---------------- GẮN SỰ KIỆN TOÀN CỤC ---------------- */

    els.btnHomeLogo.addEventListener("click", renderHome);
    els.btnHomeLogo.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        renderHome();
      }
    });

    els.btnBackHome.addEventListener("click", renderHome);
    els.btnReviewHome.addEventListener("click", renderHome);

    els.btnResetProgress.addEventListener("click", () => {
      if (window.confirm("Bạn có chắc muốn xóa toàn bộ điểm đã lưu của các phần không?")) {
        state.progress = {};
        saveProgress();
        renderHome();
      }
    });

    els.chkPriorityOnly.addEventListener("change", renderHome);

    els.btnToggleCheatsheet.addEventListener("click", () => {
      const isHidden = els.cheatsheetBox.classList.toggle("hidden");
      els.btnToggleCheatsheet.textContent = isHidden
        ? "📌 Xem ghi chú trọng tâm phần này"
        : "🔽 Ẩn ghi chú trọng tâm";
    });

    els.btnPrev.addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex--;
        renderQuestion();
        renderNavigator();
      }
    });

    els.btnNext.addEventListener("click", () => {
      if (state.currentIndex < state.activeQuestions.length - 1) {
        state.currentIndex++;
        renderQuestion();
        renderNavigator();
      }
    });

    els.btnSubmit.addEventListener("click", submitQuiz);

    els.btnRetryWrong.addEventListener("click", () => {
      if (state.lastWrongQuestions.length > 0 && state.currentSectionId) {
        startSection(state.currentSectionId, state.lastWrongQuestions);
      }
    });

    els.btnRetrySection.addEventListener("click", () => {
      if (state.currentSectionId) {
        startSection(state.currentSectionId, null);
      }
    });

    els.filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.reviewFilter = tab.dataset.filter || "all";
        els.filterTabs.forEach((t) => t.classList.toggle("active", t === tab));
        renderReviewList();
      });
    });

    // Khởi chạy ứng dụng
    renderHome();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();