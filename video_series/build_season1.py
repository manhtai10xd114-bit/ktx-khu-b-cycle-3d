#!/usr/bin/env python3
import json
import os
import subprocess
import sys

ART = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/0a3bcaa0-64d7-4462-8980-df9f33464a9f"
BASE = "/home/antigravity/manhtai10xd114-bit/ktx-khu-b-cycle-3d"
VS = os.path.join(BASE, "video_series")
PUB = os.path.join(BASE, "public")

IMG = {
    "ep1_gate":     f"{ART}/langdh_ep1_scene1_1798797223162.jpg",
    "ep1_ave":      f"{ART}/langdh_ep1_scene2_1798797224084.jpg",
    "ep1_court":    f"{ART}/langdh_ep1_scene3_1798797222448.jpg",
    "ep1_lotus":    f"{ART}/langdh_ep1_scene4_1798797219673.jpg",
    "ep2_alley":    f"{ART}/langdh_ep2_scene1_1798797758526.jpg",
    "ep2_canteen":  f"{ART}/langdh_ep2_scene2_1798797759410.jpg",
    "ep2_trada":    f"{ART}/langdh_ep2_scene3_1798797759887.jpg",
    "ep2_walk":     f"{ART}/langdh_ep2_scene4_1798797762984.jpg",
    "ep3_rain":     f"{ART}/langdh_ep03_rain_1798798101745.jpg",
    "ep4_bus":      f"{ART}/langdh_ep04_bus_1798798102055.jpg",
    "ep5_exam":     f"{ART}/langdh_ep05_exam_1798798106502.jpg",
    "ep6_hoda":     f"{ART}/langdh_ep06_hoda_1798798105005.jpg",
    "ep7_football": f"{ART}/langdh_ep07_football_1798798116952.jpg",
    "ep8_hallway":  f"{ART}/langdh_ep08_hallway_1798798104992.jpg",
    "ep10_stage":   f"{ART}/langdh_ep10_stage_1798798146486.jpg",
}

EPISODES = [
    (3, "Cơn mưa Sài Gòn & Biển nước KTX",
     "Mùa mưa bất chợt biến đường KTX Khu B thành dòng sông kỷ niệm của 500 anh em.",
     [("ep3_rain", "MÂY ĐEN KÉO ĐẾN", "Mới phút trước còn nắng rực, bỗng mây đen ùn ùn kéo về phủ kín nóc KTX Khu B."),
      ("ep3_rain", "BIỂN NƯỚC ĐẠI LỘ", "Mưa Sài Gòn trút trắng xóa — áo mưa đủ màu cùng nhau lội nước, đẩy xe đạp cười nắc nẻ."),
      ("ep2_trada", "TRÚ MƯA BÊN QUÁN NHỎ", "Cả hội tấp vào mái hiên gọi ly trà đá, chờ tạnh mưa mà chẳng ai chịu về sớm."),
      ("ep1_gate", "NẮNG LÊN SAU MƯA", "Mưa tạnh, mặt đường phản chiếu ánh trời vàng óng — kỷ niệm đáng nhớ nhất mùa mưa Thủ Đức.")]),

    (4, "Sáng thứ Hai chạy xe buýt tuyến 8 & 19",
     "Báo thức kêu 5 lần vẫn trễ giờ — cuộc đua sinh tồn mỗi sáng thứ Hai ở Làng Đại học.",
     [("ep1_gate", "6H30 SÁNG THỨ HAI", "Chuông báo thức reo vang, ngoài cổng KTX nắng đã lên từ lúc nào mà cả phòng mới bật dậy."),
      ("ep4_bus", "ĐUA RA TRẠM XE BUÝT", "Một tay kẹp bánh mì, một tay cầm ống vẽ — 500 anh em chạy thục mạng theo chiếc buýt xanh."),
      ("ep1_ave", "ĐẠI LỘ GIỜ CAO ĐIỂM", "Đường Làng Đại học đông nghịt sinh viên, tiếng chuông xe đạp hòa cùng tiếng gọi nhau rộn rã."),
      ("ep2_canteen", "BỮA SÁNG HỤT HƠI", "Kịp điểm danh tiết một xong là cả hội kéo ngay xuống căn tin ăn bù một bữa no nê.")]),

    (5, "Mùa thi & Deadline 3h sáng",
     "Ánh đèn bàn không bao giờ tắt trong những đêm cả phòng thức trắng cứu bài nhóm.",
     [("ep5_exam", "3 GIỜ SÁNG Ở PHÒNG KTX", "Trên bàn chất đầy laptop, sách giáo trình, ly cà phê sữa đá và những ly mì bốc khói."),
      ("ep8_hallway", "GIẢI LAO HÀNH LANG", "Cả phòng mỏi lưng ra hành lang vươn vai, đụng ngay ông bạn đang đi nấu mì thêm."),
      ("ep5_exam", "CHẠY NƯỚC RÚT CUỐI CÙNG", "Còn đúng 15 phút nữa hết hạn nộp bài — cả nhóm gõ phím như bay để cùng nhau qua môn."),
      ("ep1_gate", "BÌNH MINH SAU ĐÊM THI", "Bước ra khỏi cổng KTX trong nắng sớm, nhẹ nhõm mỉm cười vì mùa thi rồi cũng qua.")]),

    (6, "Hồ Đá chiều hoàng hôn",
     "Nơi thanh xuân Làng Đại học dừng lại vài nhịp giữa gió mát, tiếng đàn và trời tím.",
     [("ep1_ave", "CHIỀU RỦ NHAU ĐI DẠO", "Tan học sớm một buổi chiều đẹp trời, cả nhóm đạp xe rời KTX hướng về Hồ Đá lộng gió."),
      ("ep6_hoda", "BỜ HỒ RỰC NẮNG", "Ánh hoàng hôn nhuộm vàng mặt nước xanh thẳm, tiếng đàn guitar mộc vang lên nhẹ nhàng."),
      ("ep6_hoda", "BÀI HÁT THANH XUÂN", "Chẳng cần sân khấu lớn, chỉ cần vài người bạn thân ngồi cạnh nhau hát hết những câu quen thuộc."),
      ("ep2_walk", "ĐƯỜNG VỀ DƯỚI ÁNH TRĂNG", "Trời tắt nắng, cả hội thong thả đi bộ về dãy KTX sáng đèn giữa bầu trời đầy sao.")]),

    (7, "Cúp bóng đá liên tòa BA–BE",
     "Chín mươi phút nghẹt thở trên sân cỏ nhân tạo giữa sự cổ vũ cuồng nhiệt của cả khu.",
     [("ep1_court", "KHÁN ĐÀI RỰC LỬA", "Chiều chủ nhật, sân thể thao trung tâm chật kín sinh viên các tòa BA đến BE mang cờ cổ vũ."),
      ("ep7_football", "CÚ VÔ-LÊ PHÚT 89", "Đường chuyền bổng hoàn hảo — tiền đạo áo đỏ bật cao tung cú sút sấm sét vào góc lưới."),
      ("ep7_football", "VỠ ÒA CHIẾN THẮNG", "Cả khán đài bật dậy hò reo vang dội, không khí nóng hơn cả nắng chiều Thủ Đức."),
      ("ep2_canteen", "LIÊN HOAN SAU TRẬN", "Thắng hay thua đều kéo nhau đi ăn mừng một bữa no căng — đó mới là tinh thần KTX!")]),

    (8, "Bí mật hành lang KTX lúc nửa đêm",
     "Câu chuyện cười ra nước mắt khi 500 anh em tưởng gặp bóng lạ lúc 12h đêm.",
     [("ep2_walk", "12 GIỜ ĐÊM TĨNH LẶNG", "Đèn sân KTX đã dịu bớt, cả dãy nhà chìm vào không khí yên ắng hiếm hoi."),
      ("ep8_hallway", "BIỆT ĐỘI CÂY CHỔI", "Nghe tiếng bước chân là lạ ngoài hành lang, cả đám cầm chổi và mũ bảo hiểm rón rén đi xem."),
      ("ep8_hallway", "SỰ THẬT NGÃ NGỬA", "Rọi đèn pin lên… hóa ra chỉ là thằng bạn cùng tầng ngái ngủ bê tô mì gói đi ngang!"),
      ("ep2_trada", "CHUYỆN CƯỜI BẤT TẬN", "Từ đêm đó trở đi, câu chuyện 'ma mì gói' thành huyền thoại được kể lại suốt bốn năm đại học.")]),

    (9, "Phòng KTX 8 người: Chuyện nhỏ hóa to",
     "Tám cá tính khác nhau chung một căn phòng nhỏ — cãi nhau đó rồi cười ngay đó.",
     [("ep5_exam", "CUỘC HỌP ĐẦU THÁNG", "Cả phòng ngồi lại chia tiền điện nước, lịch quét nhà và ai là người hay quên tắt quạt."),
      ("ep2_canteen", "BỮA CƠM CHUNG VUI VẺ", "Xong việc là cả đám cùng nhau gọi đồ ăn, mỗi người một câu chuyện quê nhà nghe ấm lòng."),
      ("ep2_trada", "TÂM SỰ DƯỚI ÁNH ĐÈN", "Chuyện học hành, chuyện gia đình, chuyện tương lai — ở KTX không bao giờ thấy cô đơn."),
      ("ep2_walk", "NGÔI NHÀ THỨ HAI", "Tám người xa lạ từ khắp mọi miền, bỗng trở thành anh em ruột thịt trong cùng một mái nhà.")]),

    (10, "Đêm hội văn nghệ Sân Khấu Đa Năng",
     "Khi hàng nghìn ánh đèn flash hòa chung một nhịp nhạc giữa lòng KTX Khu B.",
     [("ep10_stage", "ÁNH ĐÈN SÂN KHẤU BẬT SÁNG", "Đêm đại nhạc hội sinh viên mở màn bùng nổ giữa tiếng reo hò vang cả khu ký túc xá."),
      ("ep10_stage", "CẢ BIỂN ÁNH ĐÈN FLASH", "Giai điệu quen thuộc vang lên, hàng nghìn cánh tay giơ cao điện thoại lấp lánh như bầu trời sao."),
      ("ep1_lotus", "LUNG LINH CẦU HOA SEN", "Ngay bên cạnh sân khấu, Cầu Hoa Sen LED phản chiếu rực rỡ xuống mặt hồ yên ả."),
      ("ep2_walk", "DƯ ÂM ĐÊM NHẠC", "Đêm tan nhưng cảm xúc vẫn còn nguyên — ai cũng muốn lưu giữ mãi tuổi trẻ rực rỡ này.")]),

    (11, "Tuần cuối tháng còn đúng 50k",
     "Cuộc chiến sinh tồn huyền thoại của mọi sinh viên trước ngày ba mẹ chuyển khoản.",
     [("ep5_exam", "KIỂM TRA TÀI SẢN", "Cả phòng gom hết tiền lẻ trên bàn, tính đi tính lại vẫn chỉ đủ sống thêm ba ngày nữa."),
      ("ep2_trada", "BỮA TỐI TIẾT KIỆM", "Chia nhau tô mì nóng và ly trà đá vỉa hè, thế mà vẫn cười tươi như đi tiệc nhà hàng."),
      ("ep2_alley", "ĐI DẠO XEM CHO ĐỠ THÈM", "Đi ngang phố ăn vặt hít hà mùi xiên nướng, tự hứa đầu tháng sẽ quay lại trả thù!"),
      ("ep2_canteen", "TIN NHẮN CỨU MẠNG", "Ting ting! Tiền trợ cấp về rồi — cả hội kéo thẳng ra quán cơm làm một bàn đầy ắp!")]),

    (12, "Ngày hội đạp xe vòng quanh Làng ĐH",
     "Một buổi sáng tràn đầy năng lượng cùng 500 anh em chinh phục từng con đường xanh.",
     [("ep1_gate", "XUẤT PHÁT SÁNG SỚM", "Nắng vừa lên khỏi ngọn phượng vĩ, hàng dài xe đạp đã tập trung trước cổng chính KTX Khu B."),
      ("ep1_ave", "ĐOÀN XE RỘN RÀNG", "Bánh xe lăn đều dưới hàng cờ đỏ sao vàng, ai đi ngang cũng ngoái nhìn vẫy tay chào."),
      ("ep6_hoda", "DỪNG CHÂN BÊN HỒ", "Ghế nghỉ giữa chặng ngay bên mặt nước xanh mát, hít thở gió trời trong lành nhất thành phố."),
      ("ep1_court", "VỀ ĐÍCH HOÀNG HÔN", "Ánh chiều buông xuống khi cả đoàn về đích, mệt nhoài nhưng lòng đầy ắp niềm vui.")]),

    (13, "Thư viện trung tâm & Crush bàn đối diện",
     "Lên thư viện ôn thi chỉ là cái cớ — ánh mắt bàn đối diện mới là lý do chính.",
     [("ep1_ave", "ĐƯỜNG ĐẾN THƯ VIỆN", "Chiều nắng dịu, mang theo ba lô sách vở nhưng lòng cứ hồi hộp chẳng biết hôm nay có gặp người ấy."),
      ("ep5_exam", "GÓC BÀN YÊN TĨNH", "Hai bên chăm chú ghi chép, thỉnh thoảng lại lén ngước nhìn qua hàng sách."),
      ("ep2_trada", "LỜI HẸN TRÀ SỮA", "Kết thúc buổi ôn bài bằng một câu rủ đi uống nước ngượng ngùng nhưng ngọt lịm."),
      ("ep6_hoda", "CHIỀU TÍM ĐÁNG NHỚ", "Một kỷ niệm trong veo mà mỗi lần nhớ lại thời đại học ai cũng bất giác mỉm cười.")]),

    (14, "Giặt đồ ngày mưa dở khóc dở cười",
     "Phơi đồ đầy ban công trời xanh ngắt, vừa quay lưng là cơn giông kéo tới!",
     [("ep1_gate", "BUỔI SÁNG NẮNG ĐẸP", "Thấy trời trong vắt, cả phòng phấn khởi mang cả thau đồ ra ban công phơi kín dây."),
      ("ep3_rain", "CƠN MƯA BẤT NGỜ", "Chưa đầy nửa tiếng sau, mây đen ập tới — cả phòng la hét chạy ra gom đồ thần tốc!"),
      ("ep8_hallway", "CỨU VIỆN HÀNH LANG", "Treo đồ kín hành lang bật quạt số 3 hết công suất, hy vọng sáng mai còn đồ sạch đi học."),
      ("ep2_trada", "CƯỜI BỎ QUA HẾT", "Cuối cùng vẫn phải ngồi chờ khô bằng một buổi trà đá tán gẫu xuyên chiều.")]),

    (15, "Học kỳ quân sự: Kỷ niệm không quên",
     "Một tháng sống cùng kỷ luật, tiếng còi sớm và tình đồng đội gắn kết mãi về sau.",
     [("ep1_gate", "5H SÁNG DƯỚI SÂN CỜ", "Tiếng còi tập trung vang lên giữa sương sớm, cả đại đội ngay ngắn chào buổi sáng mới."),
      ("ep1_ave", "HÀNH QUÂN ĐỀU BƯỚC", "Những bước chân đồng đều dưới hàng cây xanh, nắng gió làm làn da rám nắng đầy tự hào."),
      ("ep2_canteen", "CƠM KHAY TẬP THỂ", "Bữa cơm giản dị mà ngon lạ thường khi ăn cùng cả trăm người bạn mới quen."),
      ("ep10_stage", "ĐÊM LỬA TRẠI CHIA TAY", "Tiếng hát vang trời đêm cuối khóa — ai cũng hứa sẽ còn gặp lại nhau suốt bốn năm.")]),

    (16, "Lễ hội ẩm thực & Chợ đêm sinh viên",
     "Khi 500 anh em biến sân KTX thành khu chợ đêm rực rỡ ánh đèn và tiếng rao vui.",
     [("ep2_alley", "PHỐ CHỢ LÊN ĐÈN", "Hàng chục gian hàng sinh viên trang trí đèn lồng rực rỡ, mùi đồ nướng thơm ngào ngạt."),
      ("ep2_alley", "MÓN NGON BẤT TẬN", "Từ bánh tráng trộn, xiên que đến trà trái cây — món nào cũng do chính tay sinh viên làm."),
      ("ep10_stage", "SÂN KHẤU KHUẤY ĐỘNG", "Âm nhạc sôi động kéo hàng trăm bạn trẻ cùng nhảy múa ngay giữa trung tâm lễ hội."),
      ("ep1_lotus", "ĐÈN ĐÊM BÊN HỒ", "Kết thúc đêm hội bằng khoảnh khắc dạo bộ yên bình bên ánh đèn Cầu Hoa Sen lung linh.")]),

    (17, "Cúp điện toàn khu & Đêm đàn ca giữa sân",
     "Mất điện đột ngột lại hóa ra một trong những đêm vui và đáng nhớ nhất KTX.",
     [("ep8_hallway", "BỖNG DƯNG TẮT PHỤT", "Cả tòa nhà đang ồn ào bỗng tối om một giây rồi vỡ òa tiếng hò reo đồng thanh!"),
      ("ep1_lotus", "BẬT FLASH XUỐNG SÂN", "Mọi người rủ nhau mang ghế, bật đèn pin điện thoại kéo xuống sân hóng gió trời."),
      ("ep6_hoda", "ĐÊM ĐÀN CA MỘC", "Một cây đàn guitar giữa vòng tròn bạn bè — hát vang những bài ca thanh xuân bất hủ."),
      ("ep2_walk", "ĐIỆN SÁNG TRỞ LẠI", "Bóng đèn bật sáng đúng lúc bài hát kết thúc, tiếng vỗ tay vang vọng khắp Làng Đại học.")]),

    (18, "Đêm trước ngày chia tay năm cuối",
     "Những dòng lưu bút trên áo trắng và cái ôm thật chặt trước khi mỗi người một ngả.",
     [("ep5_exam", "DỌN LẠI TỦ ĐỒ", "Từng tấm ảnh cũ, cuốn giáo trình sờn góc và chiếc vé xe buýt bỗng ùa về bao kỷ niệm."),
      ("ep1_ave", "CHUYẾN XE ĐẠP CUỐI", "Chậm rãi đạp xe qua từng dãy nhà quen thuộc như muốn ghi nhớ hết mọi góc nhỏ KTX."),
      ("ep2_trada", "LỜI HẸN GẶP LẠI", "Quán quen đêm cuối cùng — chẳng ai nói nhiều, chỉ lặng lẽ nâng ly chúc nhau bình an."),
      ("ep2_walk", "ÁNH ĐÈN Ở LẠI", "Đêm trước ngày ra trường, nhìn lên dãy cửa sổ sáng đèn mà thấy thương vô cùng.")]),

    (19, "Đêm Gala Tốt Nghiệp bên Cầu Hoa Sen",
     "Giây phút tự hào khép lại bốn năm nỗ lực bằng ánh sáng rực rỡ nhất.",
     [("ep10_stage", "LỄ GALA TỰ HÀO", "Ánh đèn sân khấu tỏa sáng, cả hội trường reo vang chúc mừng những tân cử nhân."),
      ("ep1_lotus", "BIỂU TƯỢNG THANH XUÂN", "Cầu Hoa Sen LED rực rỡ in bóng xuống mặt hồ trong đêm tri ân thầy cô và bạn bè."),
      ("ep1_lotus", "ẢNH CHỤP 500 ANH EM", "Cả đại gia đình Làng Đại học quây quần bên nhau trong khung hình đẹp nhất tuổi trẻ."),
      ("ep10_stage", "BẦU TRỜI RỰC SÁNG", "Những tràng pháo giấy bay cao, khép lại hành trình sinh viên thật trọn vẹn và rực rỡ.")]),

    (20, "Hẹn ngày trở lại Làng Đại học (Tập cuối)",
     "Thanh xuân không kết thúc — nó chỉ chuyển sang chương mới dưới hàng phượng vĩ quen.",
     [("ep1_gate", "SÁNG RỜI KTX KHU B", "Tay kéo vali bước qua cổng chính, ngoái đầu nhìn lại nơi đã giữ trọn bốn năm thanh xuân."),
      ("ep1_ave", "THẾ HỆ MỚI TIẾP BƯỚC", "Những gương mặt tân sinh viên rạng rỡ lại nối tiếp nhau đạp xe dưới hàng cờ đỏ sao vàng."),
      ("ep6_hoda", "KÝ ỨC CÒN MÃI", "Gió Hồ Đá vẫn thổi, nắng Thủ Đức vẫn vàng, và tình bạn 500 anh em chẳng bao giờ phai."),
      ("ep1_lotus", "HẸN NGÀY TRỞ LẠI!", "Cảm ơn Làng Đại học ĐHQG-HCM — Hẹn gặp lại nhau ở Mùa 2 của 500 Anh Em!")]),
]

MOTION_CYCLE = ["zoom_in_left", "zoom_out_right", "zoom_in_left", "pan_up"]

for ep_num, title, subtitle, scene_defs in EPISODES:
    ep_str = f"{ep_num:02d}"
    spec_path = os.path.join(VS, f"ep{ep_str}.json")
    out_mp4 = os.path.join(PUB, f"500_AE_LangDaiHoc_Tap{ep_str}.mp4")

    scenes = []
    for si, (img_key, tag, sub) in enumerate(scene_defs):
        scenes.append({
            "image": IMG[img_key],
            "tag": f"CẢNH {si + 1} / 4 · {tag}",
            "subtitle": sub,
            "duration": 4.2 if si < 3 else 4.8,
            "motion": MOTION_CYCLE[si % len(MOTION_CYCLE)]
        })

    spec = {
        "eyebrow": f"TẬP {ep_num} / 20 · SERIES AI ANIME",
        "title": title,
        "subtitle": subtitle,
        "badge": f"TẬP {ep_num}/20 · 500 AE LÀNG ĐẠI HỌC",
        "intro_sec": 2.0,
        "outro_sec": 1.8,
        "outro_eyebrow": f"HẾT TẬP {ep_num} / 20" if ep_num < 20 else "HẾT MÙA 1 · 20/20 TẬP",
        "outro_title": f"Đón xem Tập {ep_num + 1}!" if ep_num < 20 else "Hẹn gặp lại Mùa 2!",
        "outro_subtitle": "500 Anh Em Làng Đại Học · ĐHQG-HCM",
        "scenes": scenes
    }

    with open(spec_path, "w", encoding="utf-8") as f:
        json.dump(spec, f, ensure_ascii=False, indent=2)

    print(f"=== Rendering Tập {ep_str}: {title} ===", flush=True)
    res = subprocess.run(
        [sys.executable, os.path.join(VS, "make_episode.py"), spec_path, out_mp4],
        check=True
    )

print("ALL 18 EPISODES (03..20) GENERATED & RENDERED!", flush=True)
