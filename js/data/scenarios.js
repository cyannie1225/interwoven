/* ==========================================================================
   Interwoven — 4 Standalone First-Person Taiwan Mandarin Games
   4 Games × 3 Chapters = 12 Rich Interactive Dialogues (62 Turns)
   Traditional Chinese (Taiwan) + Pinyin + EN / ID / VI / TL + Scene Hotspots
   ========================================================================== */

window.Interwoven = window.Interwoven || {};

window.Interwoven.CHARACTERS = {
  police_officer: {
    id: "police_officer",
    nameZh: "林警官",
    pinyin: "Lín Jǐngguān",
    voiceGender: "female",
    qwenVoice: "Serena",
    role: {
      en: "Officer Lin — Tanzi Police Station",
      id: "Petugas Lin — Kantor Polisi Tanzi",
      vi: "Cảnh sát Lâm — Đồn Cảnh Sát Tanzi",
      tl: "Opisyal Lin — Istasyon ng Pulis sa Tanzi"
    },
    filename: "assets/characters/police_officer.png",
    location: "police_station"
  },
  station_attendant: {
    id: "station_attendant",
    nameZh: "陳站務員",
    pinyin: "Chén Zhànwùyuán",
    voiceGender: "male",
    qwenVoice: "Eric",
    role: {
      en: "Attendant Chen — Tanzi Station (TRA)",
      id: "Petugas Chen — Stasiun Kereta Tanzi (TRA)",
      vi: "Nhân viên Trần — Ga Tàu Tanzi (TRA)",
      tl: "Staff Chen — Istasyon ng Tren sa Tanzi (TRA)"
    },
    filename: "assets/characters/station_attendant.png",
    location: "train_station"
  },
  nurse: {
    id: "nurse",
    nameZh: "王護理師",
    pinyin: "Wáng Hùlǐshī",
    voiceGender: "female",
    qwenVoice: "Serena",
    role: {
      en: "Nurse Wang — Tanzi Community Clinic",
      id: "Perawat Wang — Klinik Masyarakat Tanzi",
      vi: "Y tá Vương — Phòng Khám Cộng Đồng Tanzi",
      tl: "Nars Wang — Lokal na Klinika sa Tanzi"
    },
    filename: "assets/characters/nurse.png",
    location: "healthcare"
  },
  doctor: {
    id: "doctor",
    nameZh: "吳醫師",
    pinyin: "Wú Yīshī",
    voiceGender: "male",
    qwenVoice: "Uncle_Fu",
    role: {
      en: "Dr. / Pharmacist Wu — Tanzi Clinic & Pharmacy",
      id: "Dokter / Apoteker Wu — Klinik & Apotek Tanzi",
      vi: "Bác sĩ / Dược sĩ Ngô — Phòng Khám & Nhà Thuốc Tanzi",
      tl: "Doktor / Parmasyutiko Wu — Klinika at Botika sa Tanzi"
    },
    filename: "assets/characters/doctor.png",
    location: "healthcare"
  },
  store_clerk: {
    id: "store_clerk",
    nameZh: "阿傑店員",
    pinyin: "Ājié Diànyuán",
    voiceGender: "male",
    qwenVoice: "Dylan",
    role: {
      en: "Clerk A-Jie — Tanzi Convenience Store",
      id: "Kasir A-Jie — Minimarket Tanzi",
      vi: "Nhân viên A Kiệt — Cửa Hàng Tiện Lợi Tanzi",
      tl: "Kahera A-Jie — Convenience Store sa Tanzi"
    },
    filename: "assets/characters/store_clerk.png",
    location: "supermarket"
  }
};

window.Interwoven.LOCATIONS = [
  // =========================================================================
  // GAME 1: POLICE STATION (派出所)
  // =========================================================================
  {
    id: "police_station",
    gamePage: "games/police-station.html",
    zh: "潭子派出所",
    pinyin: "Tánzi Pàichūsuǒ",
    characterId: "police_officer",
    bgFile: "assets/backgrounds/police_station.jpg",
    themeColor: "#1d354e",
    intro: {
      kicker: {
        en: "Tanzi, Taichung · Zhongshan Rd.",
        id: "Tanzi, Taichung · Jl. Zhongshan",
        vi: "Tanzi, Đài Trung · Đường Trung Sơn",
        tl: "Tanzi, Taichung · Zhongshan Rd."
      },
      welcomeZh: "歡迎來到潭子派出所。",
      welcomePinyin: "Huānyíng láidào Tánzi Pàichūsuǒ.",
      welcome: {
        en: "Welcome to Tanzi Police Station.",
        id: "Selamat datang di Kantor Polisi Tanzi.",
        vi: "Chào mừng đến Đồn Cảnh Sát Tanzi.",
        tl: "Maligayang pagdating sa Istasyon ng Pulis sa Tanzi."
      },
      atmosphere: {
        en: "Whether you misplaced a wallet, need directions, or found a phone, Officer Lin is ready to help.",
        id: "Baik saat kehilangan dompet, bertanya arah, atau menyerahkan barang temuan, Petugas Lin siap membantu.",
        vi: "Dù bạn mất ví, cần hỏi đường hay nộp đồ nhặt được, cảnh sát Lâm luôn sẵn sàng hỗ trợ.",
        tl: "Kung nawalan ka ng pitaka, nagtatanong ng daan, o may napulot na gamit, handang tumulong si Opisyal Lin."
      }
    },
    pocketItems: [
      {
        id: "item_pol_arc",
        vocabId: "v_juliuzheng",
        zh: "居留證影本",
        pinyin: "jūliúzhèng yǐngběn",
        label: { en: "ARC Photo", id: "Foto ARC", vi: "Ảnh thẻ ARC", tl: "Larawan ng ARC" },
        note: {
          en: "Keeping a photo of your ARC card on your phone helps police look up your info faster.",
          id: "Menyimpan foto kartu ARC di ponsel membantu polisi mencari data Anda lebih cepat.",
          vi: "Lưu ảnh chụp thẻ cư trú trên điện thoại giúp cảnh sát tra thông tin nhanh hơn.",
          tl: "Malaking tulong ang larawan ng ARC card sa cellphone kapag nag-uulat sa pulis."
        }
      },
      {
        id: "item_pol_phone",
        vocabId: "v_dianhua",
        zh: "電話號碼",
        pinyin: "diànhuà hàomǎ",
        label: { en: "Phone Number", id: "Nomor HP", vi: "Số điện thoại", tl: "Numero ng Phone" },
        note: {
          en: "Show your Taiwan mobile number clearly so officers can call you when your item is found.",
          id: "Tunjukkan nomor HP Taiwan Anda agar polisi bisa segera menghubungi Anda.",
          vi: "Đưa số điện thoại Đài Loan để cảnh sát liên hệ ngay khi tìm thấy đồ.",
          tl: "Ipakita ang numero mo para matawagan ka agad ng pulis kapag nahanap ang gamit."
        }
      },
      {
        id: "item_pol_found",
        vocabId: "v_jiandao",
        zh: "撿到的手機",
        pinyin: "jiǎndào de shǒujī",
        label: { en: "Found Phone", id: "HP Temuan", vi: "Điện thoại nhặt được", tl: "Napulot na Phone" },
        note: {
          en: "Hand found items directly to the duty desk — officers log it and contact the owner.",
          id: "Serahkan barang temuan ke meja jaga — petugas akan mencatat dan menghubungi pemiliknya.",
          vi: "Giao đồ nhặt được tại bàn trực — cảnh sát sẽ ghi sổ và liên hệ chủ nhân.",
          tl: "Ibigay ang napulot na gamit sa desk — itatala ito at kokontakin ang may-ari."
        }
      }
    ],
    name: {
      en: "Tanzi Police Station",
      id: "Kantor Polisi Tanzi",
      vi: "Đồn Cảnh Sát Tanzi",
      tl: "Istasyon ng Pulis sa Tanzi"
    },
    description: {
      en: "Report lost items like your wallet or ARC, ask for directions around Tanzi, turn in found items, and learn Taiwan's 1955 hotline.",
      id: "Laporkan barang hilang seperti dompet atau ARC, tanya arah di sekitar Tanzi, serahkan barang temuan, dan kenali hotline 1955.",
      vi: "Trình báo mất ví hoặc thẻ cư trú, hỏi đường quanh khu vực Tanzi, nộp đồ nhặt được và tìm hiểu đường dây nóng 1955.",
      tl: "Mag-ulat ng nawawalang pitaka o ARC, magtanong ng direksyon sa Tanzi, magbalik ng napulot na gamit, at alamin ang 1955 hotline."
    },
    hotspots: [
      {
        id: "hs_pol_sign",
        x: 61,
        y: 23,
        vocabId: "v_paichusuo",
        labelZh: "潭子派出所",
        pinyin: "Tánzi pàichūsuǒ",
        tip: {
          en: "Tanzi neighborhood police station on Zhongshan Rd. — open 24/7 for lost items, directions, and community help.",
          id: "Kantor polisi setempat Tanzi di Jl. Zhongshan — buka 24 jam untuk laporan kehilangan, petunjuk arah, dan bantuan.",
          vi: "Đồn cảnh sát khu vực Tanzi trên đường Trung Sơn — mở cửa 24/7 hỗ trợ báo mất đồ, chỉ đường và giúp đỡ.",
          tl: "Lokal na istasyon ng pulis sa Zhongshan Rd., Tanzi — bukas 24/7 para sa nawawalang gamit, direksyon, at tulong."
        }
      },
      {
        id: "hs_pol_1955",
        x: 83,
        y: 44,
        vocabId: "v_zhuanxian",
        labelZh: "1955 諮詢專線",
        pinyin: "1955 zīxún zhuānxiàn",
        tip: {
          en: "Taiwan's free 24/7 multilingual hotline supporting English, Indonesian, Vietnamese, Tagalog & Thai.",
          id: "Hotline gratis 24 jam Taiwan yang melayani bahasa Indonesia, Inggris, Vietnam, Tagalog & Thailand.",
          vi: "Đường dây nóng miễn phí 24/7 của Đài Loan hỗ trợ tiếng Việt, Anh, Indonesia, Tagalog & Thái.",
          tl: "Libreng 24/7 hotline sa Taiwan na may suporta sa Tagalog, English, Indonesian, Vietnamese at Thai."
        }
      },
      {
        id: "hs_pol_form",
        x: 91,
        y: 30,
        vocabId: "v_baoandan",
        labelZh: "報案單",
        pinyin: "bào'àndān",
        tip: {
          en: "Police report receipt — keep this document if you need to replace a lost ARC card.",
          id: "Surat tanda lapor polisi — simpan dokumen ini untuk mengurus penggantian ARC hilang.",
          vi: "Giấy xác nhận trình báo — hãy giữ lại để làm thủ tục cấp lại thẻ cư trú bị mất.",
          tl: "Resibo ng police report — itago ito kung kailangang magpagawa ng bagong ARC card."
        }
      },
      {
        id: "hs_pol_window",
        x: 15,
        y: 36,
        vocabId: "v_milu",
        labelZh: "中山路・問路",
        pinyin: "Zhōngshān Lù · wènlù",
        tip: {
          en: "Officers happily give walking directions toward Tanzi Station or help call a taxi if you get lost at night.",
          id: "Petugas polisi senang memberi petunjuk jalan menuju Stasiun Tanzi atau membantu memanggil taksi jika tersesat.",
          vi: "Cảnh sát rất sẵn lòng chỉ đường ra Ga Tanzi hoặc gọi taxi giúp bạn nếu bị lạc vào buổi tối.",
          tl: "Masayang nagbibigay ng direksyon papuntang Tanzi Station o tumutulong magpatawag ng taxi ang mga pulis."
        }
      }
    ],
    episodes: [
      // --- Police Chapter 1 (6 turns) ---
      {
        id: "police_lost_wallet",
        characterId: "police_officer",
        zhTitle: "報案：遺失錢包與居留證",
        title: {
          en: "Chapter 1: Reporting a Lost Wallet & ARC",
          id: "Bab 1: Melaporkan Dompet & ARC Hilang",
          vi: "Chương 1: Trình Báo Mất Ví & Thẻ Cư Trú",
          tl: "Kabanata 1: Pag-uulat ng Nawawalang Pitaka at ARC"
        },
        vocabIds: ["v_paichusuo", "v_baoan", "v_bujian", "v_qianbao", "v_juliuzheng", "v_dianhua", "v_baoandan"],
        culturalTip: {
          en: "Taiwan's neighborhood police stations (派出所) are friendly and open 24/7. Keep your 報案單 (report receipt) safely — you may need it when reapplying for an ARC card.",
          id: "Kantor polisi setempat di Taiwan (派出所) ramah dan buka 24 jam. Simpan surat tanda lapor (報案單) untuk mengurus kartu ARC baru.",
          vi: "Đồn cảnh sát khu vực ở Đài Loan (派出所) rất thân thiện và mở 24/7. Hãy giữ kỹ giấy 報案單 để làm lại thẻ cư trú nếu cần.",
          tl: "Bukas 24/7 at matulungin ang mga istasyon ng pulis (派出所) sa Taiwan. Itago nang mabuti ang 報案單 para sa pagpapalit ng ARC."
        },
        turns: [
          {
            id: "pol1_t1",
            mood: "helpful",
            npc: {
              zh: "你好，歡迎來到潭子派出所。請問今天需要什麼幫忙嗎？",
              pinyin: "Nǐ hǎo, huānyíng láidào Tánzi pàichūsuǒ. Qǐngwèn jīntiān xūyào shénme bāngmáng ma?",
              en: "Hello, welcome to Tanzi Police Station. How can I help you today?",
              id: "Halo, selamat datang di Kantor Polisi Tanzi. Ada yang bisa saya bantu hari ini?",
              vi: "Xin chào, chào mừng đến Đồn Cảnh Sát Tanzi. Hôm nay tôi có thể giúp gì cho bạn?",
              tl: "Magandang araw, tuloy po sa Istasyon ng Pulis sa Tanzi. Ano po ang maitutulong ko ngayon?"
            },
            choices: [
              {
                correct: true,
                zh: "您好，我想報案，我的錢包不見了。",
                pinyin: "Nínhǎo, wǒ xiǎng bào'àn, wǒ de qiánbāo bújiàn le.",
                en: "Hello, I'd like to file a report — my wallet is missing.",
                id: "Halo, saya ingin melapor, dompet saya hilang.",
                vi: "Xin chào, tôi muốn trình báo, ví của tôi bị mất rồi.",
                tl: "Magandang araw po, gusto ko pong mag-ulat, nawawala ang pitaka ko.",
                feedback: {
                  en: "Clear and polite! Using 報案 (file a report) and 不見了 (is missing) tells the officer right away.",
                  id: "Jelas dan sopan! Menggunakan 報案 (melapor) dan 不見了 (hilang) langsung dipahami petugas.",
                  vi: "Rõ ràng và lịch sự! Dùng 報案 (trình báo) và 不見了 (bị mất) giúp cảnh sát hiểu ngay.",
                  tl: "Malinaw at magalang! Agad maiintindihan ng pulis ang 報案 at 不見了."
                }
              },
              {
                correct: false,
                zh: "請問這樣總共多少錢？",
                pinyin: "Qǐngwèn zhèyàng zǒnggòng duōshǎo qián?",
                en: "Excuse me, how much is the total?",
                id: "Permisi, totalnya berapa?",
                vi: "Xin hỏi tổng cộng bao nhiêu tiền?",
                tl: "Mawalang-galang po, magkano po lahat?",
                feedback: {
                  en: "That phrase is for shopping! Let the officer know your wallet is missing (錢包不見了).",
                  id: "Kalimat itu untuk berbelanja! Beri tahu petugas bahwa dompet Anda hilang (錢包不見了).",
                  vi: "Câu đó dùng khi mua sắm! Hãy báo với cảnh sát rằng ví của bạn bị mất (錢包不見了).",
                  tl: "Para sa pamimili iyan! Sabihin sa pulis na nawawala ang pitaka mo (錢包不見了)."
                }
              },
              {
                correct: false,
                zh: "我想幫悠遊卡加值五百塊。",
                pinyin: "Wǒ xiǎng bāng Yōuyóukǎ jiāzhí wǔbǎi kuài.",
                en: "I want to top up my EasyCard with NT$500.",
                id: "Saya mau isi saldo EasyCard 500 NT.",
                vi: "Tôi muốn nạp 500 Đài tệ vào thẻ EasyCard.",
                tl: "Gusto ko pong magpa-load ng 500 NT sa EasyCard.",
                feedback: {
                  en: "EasyCard top-ups are done at stations or convenience stores — here, tell Officer Lin your wallet is missing!",
                  id: "Isi saldo EasyCard dilakukan di stasiun atau minimarket — di sini laporkan dompet Anda yang hilang!",
                  vi: "Nạp thẻ EasyCard ở nhà ga hoặc cửa hàng tiện lợi — ở đây hãy báo mất ví nhé!",
                  tl: "Sa istasyon o tindahan nagpapa-load ng EasyCard — dito, i-ulat ang nawawalang pitaka!"
                }
              }
            ]
          },
          {
            id: "pol1_t2",
            mood: "thinking",
            npc: {
              zh: "別擔心，我們來幫您找。請問錢包是什麼顏色的？裡面有什麼證件或東西？",
              pinyin: "Bié dānxīn, wǒmen lái bāng nín zhǎo. Qǐngwèn qiánbāo shì shénme yánsè de? Lǐmiàn yǒu shénme zhèngjiàn huò dōngxi?",
              en: "Don't worry, we'll help you look for it. What color is the wallet, and what IDs or items are inside?",
              id: "Jangan khawatir, kami bantu mencari. Dompetnya warna apa, dan ada kartu identitas atau barang apa di dalamnya?",
              vi: "Đừng lo lắng, chúng tôi sẽ giúp tìm. Ví màu gì và bên trong có giấy tờ hay đồ gì?",
              tl: "Huwag mag-alala, tutulong kaming hanapin ito. Anong kulay ng pitaka at anong mga ID o gamit ang nasa loob?"
            },
            choices: [
              {
                correct: true,
                zh: "是黑色的皮夾，裡面有我的居留證、悠遊卡和大概一千塊現金。",
                pinyin: "Shì hēisè de píjiā, lǐmiàn yǒu wǒ de jūliúzhèng, Yōuyóukǎ hé dàgài yìqiān kuài xiànjīn.",
                en: "It's a black wallet; inside are my ARC card, EasyCard, and about NT$1,000 in cash.",
                id: "Dompet hitam, di dalamnya ada kartu ARC, EasyCard, dan uang tunai sekitar 1.000 NT.",
                vi: "Là ví màu đen, bên trong có thẻ cư trú (ARC), EasyCard và khoảng 1.000 Đài tệ tiền mặt.",
                tl: "Itim na pitaka po; nasa loob ang ARC card, EasyCard, at mga NT$1,000 na cash.",
                feedback: {
                  en: "Awesome detail! Mentioning your 居留證 (ARC) and approximate cash helps verify ownership quickly.",
                  id: "Detail yang sangat jelas! Menyebutkan kartu 居留證 (ARC) dan perkiraan uang tunai sangat membantu.",
                  vi: "Chi tiết rất rõ ràng! Nêu rõ 居留證 (thẻ cư trú) và số tiền mặt giúp xác minh rất nhanh.",
                  tl: "Napakalinaw na detalye! Malaking tulong ang pagbanggit ng ARC at halaga ng pera."
                }
              },
              {
                correct: false,
                zh: "我從昨天晚上開始發燒和咳嗽。",
                pinyin: "Wǒ cóng zuótiān wǎnshàng kāishǐ fāshāo hé késòu.",
                en: "I've had a fever and cough since last night.",
                id: "Saya demam dan batuk sejak tadi malam.",
                vi: "Tôi bị sốt và ho từ tối hôm qua.",
                tl: "May lagnat at ubo po ako mula kagabi.",
                feedback: {
                  en: "Those are clinic symptoms! Describe your black wallet and the items inside.",
                  id: "Itu gejala untuk klinik! Jelaskan warna dompet dan isinya.",
                  vi: "Đó là triệu chứng ở phòng khám! Hãy mô tả màu ví và đồ vật bên trong nhé.",
                  tl: "Sintomas sa klinika iyan! Ilarawan ang kulay at laman ng pitaka mo."
                }
              }
            ]
          },
          {
            id: "pol1_t3",
            mood: "thinking",
            npc: {
              zh: "好的，我記下來了。您還記得大概是什麼時候、在哪裡不見的嗎？",
              pinyin: "Hǎo de, wǒ jì xiàlái le. Nín hái jìde dàgài shì shénme shíhòu, zài nǎlǐ bújiàn de ma?",
              en: "Got it, I've written that down. Do you remember roughly when and where you lost it?",
              id: "Baik, sudah saya catat. Apakah Anda ingat kira-kira kapan dan di mana hilangnya?",
              vi: "Được rồi, tôi đã ghi lại. Bạn có nhớ khoảng mấy giờ và ở đâu bị mất không?",
              tl: "Sige po, naisulat ko na. Naaalala pa po ba ninyo kung kailan at saan ito nawala?"
            },
            choices: [
              {
                correct: true,
                zh: "大概一個小時前，在潭子火車站附近的公車站牌那裡。",
                pinyin: "Dàgài yí ge xiǎoshí qián, zài Tánzi huǒchēzhàn fùjìn de gōngchē zhànpái nàlǐ.",
                en: "About an hour ago, near the bus stop by Tanzi Train Station.",
                id: "Sekitar satu jam yang lalu, di dekat halte bus di sebelah Stasiun Kereta Tanzi.",
                vi: "Khoảng một tiếng trước, ở gần trạm xe buýt cạnh Ga Tàu Tanzi.",
                tl: "Mga isang oras na ang nakalipas, malapit sa bus stop sa tabi ng Tanzi Train Station.",
                feedback: {
                  en: "Great time & place details! Officers can check nearby lost-and-found reports right away.",
                  id: "Detail waktu dan tempat sangat bagus! Polisi bisa langsung memeriksa laporan barang temuan di sekitar sana.",
                  vi: "Thông tin thời gian và địa điểm rất rõ! Cảnh sát có thể kiểm tra ngay các đồ nhặt được quanh đó.",
                  tl: "Magandang detalye ng oras at lugar! Madaling matitingnan ng pulis ang mga ulat malapit doon."
                }
              },
              {
                correct: false,
                zh: "這個藥一天三次，飯後吃。",
                pinyin: "Zhège yào yìtiān sāncì, fànhòu chī.",
                en: "Take this medicine three times a day after meals.",
                id: "Obat ini diminum tiga kali sehari setelah makan.",
                vi: "Thuốc này uống ngày ba lần sau bữa ăn.",
                tl: "Inumin ang gamot na ito tatlong beses sa isang araw pagkatapos kumain.",
                feedback: {
                  en: "Officer Lin asked WHEN and WHERE you lost your wallet — choose the reply about an hour ago near the train station.",
                  id: "Petugas Lin menanyakan KAPAN dan DI MANA dompet hilang — pilih jawaban sekitar satu jam lalu dekat stasiun.",
                  vi: "Cảnh sát hỏi KHI NÀO và Ở ĐÂU bị mất ví — hãy chọn câu khoảng một tiếng trước gần ga tàu.",
                  tl: "Tinanong ni Opisyal Lin kung KAILAN at SAAN nawala ang pitaka — piliin ang sagot tungkol sa istasyon."
                }
              }
            ]
          },
          {
            id: "pol1_t4",
            mood: "helpful",
            npc: {
              zh: "了解，我們先幫您查詢遺失物系統。請問方便留下您的姓名和電話號碼嗎？",
              pinyin: "Liǎojiě, wǒmen xiān bāng nín cháxún yíshīwù xìtǒng. Qǐngwèn fāngbiàn liúxià nín de xìngmíng hé diànhuà hàomǎ ma?",
              en: "Understood — I'll check the lost property system now. Could you please leave your name and phone number?",
              id: "Mengerti, kami cek sistem barang hilang dulu. Boleh tinggalkan nama dan nomor telepon Anda?",
              vi: "Hiểu rồi, chúng tôi sẽ tra hệ thống đồ thất lạc ngay. Bạn vui lòng để lại họ tên và số điện thoại nhé?",
              tl: "Naiintindihan ko, titingnan ko sa lost property system. Puwede po bang iwan ang pangalan at numero ng telepono ninyo?"
            },
            choices: [
              {
                correct: true,
                zh: "好的，這是我的姓名和手機號碼，我寫在紙上給您。",
                pinyin: "Hǎo de, zhè shì wǒ de xìngmíng hé shǒujī hàomǎ, wǒ xiě zài zhǐ shàng gěi nín.",
                en: "Sure, here are my name and mobile number — I'll write them on paper for you.",
                id: "Baik, ini nama dan nomor HP saya, saya tuliskan di kertas untuk Anda.",
                vi: "Vâng, đây là tên và số di động của tôi, tôi viết ra giấy gửi chị.",
                tl: "Opo, ito ang pangalan at cellphone number ko — isusulat ko po sa papel para sa inyo.",
                feedback: {
                  en: "Smart move! Writing down your name and number avoids any spelling or digit mix-ups.",
                  id: "Langkah pintar! Menulis nama dan nomor HP menghindari kesalahan ejaan atau angka.",
                  vi: "Rất thông minh! Viết tên và số điện thoại ra giấy giúp tránh nhầm lẫn.",
                  tl: "Matalinong hakbang! Maiiwasan ang maling numero kapag isinulat sa papel."
                }
              },
              {
                correct: false,
                zh: "不用購物袋，發票印出來就好。",
                pinyin: "Búyòng gòuwùdài, fāpiào yìn chūlái jiù hǎo.",
                en: "No bag needed, just print the receipt.",
                id: "Tidak perlu kantong, cetak struknya saja.",
                vi: "Không cần túi, in hóa đơn ra là được.",
                tl: "Hindi na kailangan ng bag, i-print na lang ang resibo.",
                feedback: {
                  en: "That's a store checkout phrase! Give Officer Lin your name and phone number.",
                  id: "Itu kalimat kasir! Berikan nama dan nomor telepon Anda kepada petugas.",
                  vi: "Đó là câu ở quầy thu ngân! Hãy cung cấp tên và số điện thoại cho cảnh sát nhé.",
                  tl: "Para sa kahera iyan! Ibigay ang iyong pangalan at numero ng telepono kay Opisyal Lin."
                }
              }
            ]
          },
          {
            id: "pol1_t5",
            mood: "helpful",
            npc: {
              zh: "謝謝。剛剛查詢附近還沒有人送來，不過沒關係，我已經開好報案單給您了。如果居留證要補辦，這張單子很有用。",
              pinyin: "Xièxie. Gānggāng cháxún fùjìn hái méiyǒu rén sòng lái, búguò méiguānxi, wǒ yǐjīng kāihǎo bào'àndān gěi nín le. Rúguǒ jūliúzhèng yào bǔbàn, zhè zhāng dānzi hěn yǒuyòng.",
              en: "Thanks. Nobody nearby has turned it in yet, but don't worry — I've prepared your police report receipt. It's very useful if you need to replace your ARC.",
              id: "Terima kasih. Belum ada yang menyerahkan, tapi jangan khawatir — surat tanda lapornya sudah siap. Ini sangat berguna untuk mengurus penggantian ARC.",
              vi: "Cảm ơn. Hiện quanh đây chưa có ai mang đến nộp, nhưng đừng lo — tôi đã lập xong giấy báo mất cho bạn. Giấy này rất cần nếu bạn làm lại thẻ cư trú.",
              tl: "Salamat. Wala pang nagbabalik sa ngayon, pero huwag mag-alala — handa na ang police report receipt mo. Mahalaga ito kung magpapalit ka ng ARC."
            },
            choices: [
              {
                correct: true,
                zh: "請問如果有人撿到，警察局會打電話通知我嗎？",
                pinyin: "Qǐngwèn rúguǒ yǒurén jiǎndào, jǐngchájú huì dǎ diànhuà tōngzhī wǒ ma?",
                en: "Excuse me, if someone finds it, will the police station call to let me know?",
                id: "Permisi, jika ada yang menemukan, apakah kantor polisi akan menelepon saya?",
                vi: "Xin hỏi nếu có người nhặt được, đồn cảnh sát sẽ gọi điện báo cho tôi chứ ạ?",
                tl: "Kung may makapulot po nito, tatawagan po ba ako ng istasyon ng pulis?",
                feedback: {
                  en: "Great follow-up question! Knowing what happens next gives you peace of mind.",
                  id: "Pertanyaan lanjutan yang sangat baik! Mengetahui langkah selanjutnya membuat Anda lebih tenang.",
                  vi: "Câu hỏi tiếp theo rất hay! Biết rõ quy trình giúp bạn yên tâm hơn nhiều.",
                  tl: "Magandang tanong! Mas panatag ka kapag alam mo ang susunod na mangyayari."
                }
              },
              {
                correct: false,
                zh: "請到第二月台搭南下區間車。",
                pinyin: "Qǐng dào dì èr yuètái dā nánxià qūjiānchē.",
                en: "Please go to Platform 2 to take the Southbound Local Train.",
                id: "Silakan ke Peron 2 untuk naik Kereta Lokal arah Selatan.",
                vi: "Vui lòng đến sân ga 2 để đi tàu thường hướng Nam.",
                tl: "Pumunta sa Platform 2 para sumakay ng Southbound Local Train.",
                feedback: {
                  en: "Ask Officer Lin whether the station will call you if someone turns in your wallet!",
                  id: "Tanyakan pada Petugas Lin apakah polisi akan menelepon jika dompet ditemukan!",
                  vi: "Hãy hỏi cảnh sát xem họ có gọi báo khi có người nhặt được ví không nhé!",
                  tl: "Itanong kay Opisyal Lin kung tatawagan ka nila kapag may nakapulot ng pitaka mo!"
                }
              }
            ]
          },
          {
            id: "pol1_t6",
            mood: "happy",
            npc: {
              zh: "會的！只要一有消息我們立刻聯絡您。也記得先掛失銀行卡喔。祝您順利找回來！",
              pinyin: "Huì de! Zhǐyào yì yǒu xiāoxi wǒmen lìkè liánluò nín. Yě jìde xiān guàshī yínhángkǎ o. Zhù nín shùnlì zhǎo huílái!",
              en: "Yes! We'll contact you the moment there's news. Also remember to report any bank cards lost. Hope it turns up soon!",
              id: "Tentu! Begitu ada kabar kami langsung hubungi Anda. Jangan lupa blokir kartu bank juga ya. Semoga cepat ketemu!",
              vi: "Có chứ! Ngay khi có tin chúng tôi sẽ liên hệ bạn liền. Cũng nhớ khóa thẻ ngân hàng trước nhé. Chúc bạn sớm tìm lại được!",
              tl: "Opo! Tatawagan ka namin agad kapag may balita. Tandaan ding ipa-block muna ang bank cards. Sana mahanap agad!"
            },
            choices: [
              {
                correct: true,
                zh: "太感謝林警官了，辛苦您了！",
                pinyin: "Tài gǎnxiè Lín jǐngguān le, xīnkǔ nín le!",
                en: "Thank you so much, Officer Lin — I really appreciate your hard work!",
                id: "Terima kasih banyak, Petugas Lin — terima kasih atas kerja keras Anda!",
                vi: "Cảm ơn cảnh sát Lâm nhiều lắm, chị vất vả rồi!",
                tl: "Maraming salamat po, Opisyal Lin — salamat sa inyong tulong at sipag!",
                feedback: {
                  en: "Warm and authentic! 辛苦您了 is one of the nicest ways to thank public servants in Taiwan.",
                  id: "Hangat dan sangat khas Taiwan! 辛苦您了 adalah cara terbaik berterima kasih atas kerja keras petugas.",
                  vi: "Ấm áp và tự nhiên! 辛苦您了 là lời cảm ơn tuyệt vời nhất tại Đài Loan.",
                  tl: "Napakainit at natural! Magandang pasasalamat sa Taiwan ang 辛苦您了."
                }
              }
            ]
          }
        ]
      },
      // --- Police Chapter 2 (5 turns) ---
      {
        id: "police_directions",
        characterId: "police_officer",
        zhTitle: "迷路問路與確認地標",
        title: {
          en: "Chapter 2: Lost in the City & Asking Directions",
          id: "Bab 2: Tersesat & Bertanya Arah",
          vi: "Chương 2: Bị Lạc Đường & Hỏi Đường",
          tl: "Kabanata 2: Naligaw at Nagtatanong ng Direksyon"
        },
        vocabIds: ["v_milu", "v_zhizou", "v_youzhuan", "v_paichusuo"],
        culturalTip: {
          en: "In Taiwan, locals give directions using traffic lights (紅綠燈), intersections (路口), and convenience stores (便利商店) rather than compass directions!",
          id: "Di Taiwan, penduduk lokal memberi arah memakai lampu lalu lintas (紅綠燈), persimpangan (路口), dan minimarket (便利商店)!",
          vi: "Ở Đài Loan, người dân hay chỉ đường bằng đèn giao thông (紅綠燈), ngã tư (路口) và cửa hàng tiện lợi (便利商店)!",
          tl: "Sa Taiwan, traffic light (紅綠燈), kanto (路口), at convenience store (便利商店) ang karaniwang palatandaan sa direksyon!"
        },
        turns: [
          {
            id: "pol2_t1",
            mood: "helpful",
            npc: {
              zh: "你好，看起來你在找路，請問需要我幫你指路嗎？",
              pinyin: "Nǐ hǎo, kàn qǐlái nǐ zài zhǎolù, qǐngwèn xūyào wǒ bāng nǐ zhǐlù ma?",
              en: "Hello, it looks like you're looking for a place. Would you like me to help with directions?",
              id: "Halo, sepertinya Anda sedang mencari jalan. Perlu saya bantu tunjukkan arah?",
              vi: "Xin chào, trông bạn như đang tìm đường. Bạn có cần tôi chỉ đường giúp không?",
              tl: "Hello, mukhang naghahanap ka ng daan. Kailangan po ba ng tulong sa direksyon?"
            },
            choices: [
              {
                correct: true,
                zh: "不好意思，我迷路了。請問潭子火車站怎麼走？",
                pinyin: "Bùhǎoyìsi, wǒ mílù le. Qǐngwèn Tánzi huǒchēzhàn zěnme zǒu?",
                en: "Excuse me, I'm lost. How do I get to Tanzi Train Station?",
                id: "Permisi, saya tersesat. Bagaimana jalan ke Stasiun Kereta Tanzi?",
                vi: "Xin lỗi, tôi bị lạc đường. Xin hỏi đi đến Ga Tàu Tanzi thế nào ạ?",
                tl: "Pasensya na po, naliligaw ako. Paano po pumunta sa Tanzi Train Station?",
                feedback: {
                  en: "Super polite! Starting with 不好意思 (bùhǎoyìsi) makes locals immediately eager to help.",
                  id: "Sangat sopan! Memulai dengan 不好意思 membuat warga Taiwan langsung semangat membantu.",
                  vi: "Rất lịch sự! Bắt đầu bằng 不好意思 khiến người Đài Loan cực kỳ nhiệt tình giúp đỡ.",
                  tl: "Napakagalang! Mabilis tumulong ang mga lokal kapag nagsimula ka sa 不好意思."
                }
              },
              {
                correct: false,
                zh: "請問這裡可以繳電費嗎？",
                pinyin: "Qǐngwèn zhèlǐ kěyǐ jiǎo diànfèi ma?",
                en: "Can I pay my electricity bill here?",
                id: "Apakah bisa bayar tagihan listrik di sini?",
                vi: "Ở đây có đóng tiền điện được không?",
                tl: "Puwede po bang magbayad ng kuryente dito?",
                feedback: {
                  en: "Try telling Officer Lin you're lost (我迷路了) and asking how to reach the train station!",
                  id: "Coba katakan Anda tersesat (我迷路了) dan tanyakan jalan ke stasiun kereta!",
                  vi: "Hãy nói với cảnh sát rằng bạn bị lạc (我迷路了) và hỏi đường ra ga tàu!",
                  tl: "Sabihin kay Opisyal Lin na naliligaw ka (我迷路了) at itanong ang daan sa istasyon!"
                }
              }
            ]
          },
          {
            id: "pol2_t2",
            mood: "helpful",
            npc: {
              zh: "沒問題！從這裡往前直走兩個路口，看到紅綠燈右轉，再走一下就看到了。",
              pinyin: "Méi wèntí! Cóng zhèlǐ wǎng qián zhízǒu liǎng ge lùkǒu, kàndào hónglǜdēng yòuzhuǎn, zài zǒu yíxià jiù kàndào le.",
              en: "No problem! Walk straight ahead for two intersections, turn right at the traffic light, and walk a little further.",
              id: "Tidak masalah! Jalan lurus dua persimpangan, belok kanan di lampu merah, lalu jalan sedikit lagi sudah terlihat.",
              vi: "Không vấn đề gì! Từ đây đi thẳng qua hai ngã tư, thấy đèn giao thông thì rẽ phải, đi thêm một chút là thấy.",
              tl: "Walang problema! Dumiretso ng dalawang kanto, kumanan sa traffic light, tapos lakad nang kaunti at makikita mo na."
            },
            choices: [
              {
                correct: true,
                zh: "直走兩個路口，然後在紅綠燈右轉，對嗎？",
                pinyin: "Zhízǒu liǎng ge lùkǒu, ránhòu zài hónglǜdēng yòuzhuǎn, duì ma?",
                en: "Go straight for two intersections, then turn right at the traffic light, right?",
                id: "Lurus dua persimpangan, lalu belok kanan di lampu lalu lintas, benar?",
                vi: "Đi thẳng hai ngã tư, rồi rẽ phải ở đèn giao thông, đúng không ạ?",
                tl: "Diretso ng dalawang kanto, tapos kanan sa traffic light, tama po ba?",
                feedback: {
                  en: "Repeating directions back with 對嗎？ is the best real-world habit to avoid getting lost again!",
                  id: "Mengulang petunjuk arah dengan 對嗎？ adalah kebiasaan terbaik agar tidak tersesat lagi!",
                  vi: "Nhắc lại chỉ đường kèm 對嗎？ là thói quen cực tốt để không bị đi nhầm!",
                  tl: "Magandang ugali ang pag-ulit ng direksyon gamit ang 對嗎？ para siguradong tama!"
                }
              },
              {
                correct: false,
                zh: "在紅綠燈左轉嗎？",
                pinyin: "Zài hónglǜdēng zuǒzhuǎn ma?",
                en: "Turn left at the traffic light?",
                id: "Belok kiri di lampu lalu lintas?",
                vi: "Rẽ trái ở đèn giao thông ạ?",
                tl: "Kakaliwa po ba sa traffic light?",
                feedback: {
                  en: "Watch out! Officer Lin said 右轉 (turn RIGHT), not 左轉 (turn left). Try again!",
                  id: "Hati-hati! Petugas Lin bilang 右轉 (belok kanan), bukan 左轉 (belok kiri). Coba lagi!",
                  vi: "Cẩn thận nhé! Cảnh sát nói 右轉 (rẽ phải), không phải 左轉 (rẽ trái). Thử lại nào!",
                  tl: "Ingat! 右轉 (kanan) ang sabi ni Opisyal Lin, hindi 左轉 (kaliwa). Subukan ulit!"
                }
              }
            ]
          },
          {
            id: "pol2_t3",
            mood: "helpful",
            npc: {
              zh: "對！轉角有一家很大的便利商店，看到那家店右轉就不會錯。",
              pinyin: "Duì! Zhuǎnjiǎo yǒu yì jiā hěn dà de biànlì shāngdiàn, kàndào nà jiā diàn yòuzhuǎn jiù búhuì cuò.",
              en: "Yes! There's a big convenience store at the corner — turn right when you see it and you can't miss it.",
              id: "Benar! Di sudut jalan ada minimarket besar — belok kanan saat melihat toko itu, pasti tidak salah.",
              vi: "Đúng rồi! Ở góc đường có một cửa hàng tiện lợi lớn — thấy cửa hàng đó rẽ phải là không thể nhầm được.",
              tl: "Tama! May malaking convenience store sa kanto — kumanan pagkakita mo roon at hindi ka maliligaw."
            },
            choices: [
              {
                correct: true,
                zh: "請問用走的大概要走幾分鐘？需要搭公車嗎？",
                pinyin: "Qǐngwèn yòng zǒu de dàgài yào zǒu jǐ fēnzhōng? Xūyào dā gōngchē ma?",
                en: "Excuse me, roughly how many minutes does it take on foot? Do I need to take a bus?",
                id: "Permisi, kira-kira jalan kaki berapa menit? Apakah perlu naik bus?",
                vi: "Xin hỏi đi bộ khoảng mấy phút ạ? Có cần đi xe buýt không?",
                tl: "Mga ilang minuto po kung lalakarin? Kailangan po bang mag-bus?",
                feedback: {
                  en: "Very practical question! Asking 走幾分鐘 (how many minutes walking) helps you plan your trip.",
                  id: "Pertanyaan sangat praktis! Menanyakan berapa menit berjalan kaki membantu mengatur waktu.",
                  vi: "Câu hỏi rất thiết thực! Hỏi đi bộ mấy phút giúp bạn dễ sắp xếp thời gian.",
                  tl: "Napakapraktikal na tanong! Makakatulong malaman kung malapit lang lakarin."
                }
              },
              {
                correct: false,
                zh: "我要兩顆茶葉蛋。",
                pinyin: "Wǒ yào liǎng kē cháyèdàn.",
                en: "I want two tea eggs.",
                id: "Saya mau dua telur teh.",
                vi: "Tôi muốn hai quả trứng trà.",
                tl: "Gusto ko po ng dalawang tea egg.",
                feedback: {
                  en: "Save the tea eggs for the convenience store! Ask Officer Lin how many minutes it takes to walk.",
                  id: "Simpan telur teh untuk di minimarket! Tanyakan ke Petugas Lin berapa menit jalan kaki ke stasiun.",
                  vi: "Để trứng trà cho cửa hàng tiện lợi nhé! Hãy hỏi cảnh sát xem đi bộ mất mấy phút.",
                  tl: "Sa convenience store ang tea egg! Itanong kay Opisyal Lin kung ilang minuto ang lakad."
                }
              }
            ]
          },
          {
            id: "pol2_t4",
            mood: "happy",
            npc: {
              zh: "不用搭公車喔，慢慢走大概五到七分鐘就到了！現在天色快暗了，過馬路小心車子。",
              pinyin: "Búyòng dā gōngchē o, mànmàn zǒu dàgài wǔ dào qī fēnzhōng jiù dào le! Xiànzài tiānsè kuài àn le, guò mǎlù xiǎoxīn chēzi.",
              en: "No need for a bus — an easy walk takes about 5 to 7 minutes! It's getting dark soon, so watch for scooters when crossing.",
              id: "Tidak perlu naik bus, jalan santai sekitar 5 sampai 7 menit sudah sampai! Hari mulai gelap, hati-hati menyeberang jalan ya.",
              vi: "Không cần đi xe buýt đâu, đi bộ thong thả khoảng 5 đến 7 phút là tới! Trời sắp tối rồi, sang đường cẩn thận xe cộ nhé.",
              tl: "Hindi na kailangan ng bus — mga 5 hanggang 7 minuto lang na lakad! Dumidilim na kaya mag-ingat sa pagtawid."
            },
            choices: [
              {
                correct: true,
                zh: "五分鐘很近！我記住了，謝謝警官的熱心幫忙！",
                pinyin: "Wǔ fēnzhōng hěn jìn! Wǒ jìzhù le, xièxie jǐngguān de rèxīn bāngmáng!",
                en: "Five minutes is super close! I've got it — thank you for your kind help, Officer!",
                id: "Lima menit dekat sekali! Saya sudah ingat, terima kasih atas bantuan ramah Anda, Bu Polisi!",
                vi: "Năm phút gần quá! Tôi nhớ rồi, cảm ơn sự giúp đỡ nhiệt tình của chị cảnh sát!",
                tl: "Malapit lang pala ang limang minuto! Tanda ko na po, maraming salamat sa tulong, Opisyal!",
                feedback: {
                  en: "Awesome! You understood landmarks, turns, and walking time smoothly.",
                  id: "Hebat! Anda memahami patokan jalan, belokan, dan waktu tempuh dengan lancar.",
                  vi: "Tuyệt vời! Bạn đã nắm rõ mốc đường, hướng rẽ và thời gian đi bộ.",
                  tl: "Ang galing! Malinaw mong naintindihan ang mga palatandaan, liko, at oras ng lakad."
                }
              }
            ]
          },
          {
            id: "pol2_t5",
            mood: "happy",
            npc: {
              zh: "不客氣！如果還找不到，隨時可以進便利商店問人，或再回來找我們。一路平安！",
              pinyin: "Búkèqi! Rúguǒ hái zhǎobudào, suíshí kěyǐ jìn biànlì shāngdiàn wènrén, huò zài huílái zhǎo wǒmen. Yílù píng'ān!",
              en: "You're welcome! If you still can't find it, feel free to ask at any convenience store or come right back. Safe travels!",
              id: "Sama-sama! Kalau masih belum ketemu, bisa tanya di minimarket atau kembali ke sini. Semoga selamat sampai tujuan!",
              vi: "Không có gì! Nếu vẫn chưa tìm thấy, cứ vào cửa hàng tiện lợi hỏi hoặc quay lại tìm chúng tôi. Đi đường bình an nhé!",
              tl: "Walang anuman! Kung hindi mo pa rin makita, magtanong sa convenience store o bumalik dito. Ingat sa biyahe!"
            },
            choices: [
              {
                correct: true,
                zh: "好的，謝謝您，再見！",
                pinyin: "Hǎo de, xièxie nín, zàijiàn!",
                en: "Okay, thank you, goodbye!",
                id: "Baik, terima kasih, sampai jumpa!",
                vi: "Vâng, cảm ơn chị, tạm biệt!",
                tl: "Sige po, salamat, paalam!",
                feedback: {
                  en: "Chapter 2 complete! You're ready to navigate Taiwan streets with confidence.",
                  id: "Bab 2 selesai! Anda siap menjelajahi jalanan Taiwan dengan percaya diri.",
                  vi: "Hoàn thành Chương 2! Bạn đã tự tin hỏi đường ở Đài Loan rồi.",
                  tl: "Tapos na ang Kabanata 2! Handa ka nang magtanong ng direksyon sa Taiwan."
                }
              }
            ]
          }
        ]
      },
      // --- Police Chapter 3 (5 turns) ---
      {
        id: "police_found_hotline",
        characterId: "police_officer",
        zhTitle: "拾獲物品與認識緊急專線",
        title: {
          en: "Chapter 3: Turning In a Found Phone & 1955 Hotline",
          id: "Bab 3: Menyerahkan HP Temuan & Hotline 1955",
          vi: "Chương 3: Nộp Điện Thoại Nhặt Được & Đường Dây 1955",
          tl: "Kabanata 3: Pagbabalik ng Napulot na Phone at 1955 Hotline"
        },
        vocabIds: ["v_jiandao", "v_zhuanxian", "v_dianhua", "v_paichusuo"],
        culturalTip: {
          en: "Memorize three key numbers in Taiwan: 110 (Police), 119 (Ambulance/Fire), and 1955 (24/7 free multilingual support hotline for foreign workers and residents).",
          id: "Ingat tiga nomor penting di Taiwan: 110 (Polisi), 119 (Ambulans/Pemadam), dan 1955 (hotline multibahasa gratis 24 jam termasuk bahasa Indonesia).",
          vi: "Hãy nhớ 3 số quan trọng ở Đài Loan: 110 (Cảnh sát), 119 (Cấp cứu/Cứu hỏa) và 1955 (đường dây nóng đa ngôn ngữ miễn phí 24/7 có tiếng Việt).",
          tl: "Tandaan ang 3 mahalagang numero sa Taiwan: 110 (Pulis), 119 (Ambulansya/Bumbero), at 1955 (libreng 24/7 hotline na may Tagalog at English)."
        },
        turns: [
          {
            id: "pol3_t1",
            mood: "helpful",
            npc: {
              zh: "你好！請問今天來派出所有什麼事情嗎？",
              pinyin: "Nǐ hǎo! Qǐngwèn jīntiān lái pàichūsuǒ yǒu shénme shìqíng ma?",
              en: "Hello! What brings you to the police station today?",
              id: "Halo! Ada keperluan apa datang ke kantor polisi hari ini?",
              vi: "Xin chào! Hôm nay bạn đến đồn cảnh sát có việc gì vậy?",
              tl: "Hello! Ano pong sadya ninyo sa istasyon ng pulis ngayon?"
            },
            choices: [
              {
                correct: true,
                zh: "您好，我剛剛在公園椅子上撿到一支手機，想交給警察局。",
                pinyin: "Nínhǎo, wǒ gānggāng zài gōngyuán yǐzi shàng jiǎndào yì zhī shǒujī, xiǎng jiāogěi jǐngchájú.",
                en: "Hello, I just found a phone on a park bench and want to turn it in to the police.",
                id: "Halo, saya baru menemukan ponsel di bangku taman dan ingin menyerahkannya ke polisi.",
                vi: "Xin chào, tôi vừa nhặt được một chiếc điện thoại trên ghế công viên, muốn nộp cho cảnh sát.",
                tl: "Magandang araw, nakapulot po ako ng cellphone sa upuan sa parke at gusto kong ibigay sa pulis.",
                feedback: {
                  en: "How kind! 撿到 (jiǎndào = found/picked up) is super useful in Taiwan's high-trust lost-and-found culture.",
                  id: "Baik sekali! 撿到 (menemukan) sangat berguna dalam budaya jujur barang hilang di Taiwan.",
                  vi: "Thật tốt bụng! 撿到 (nhặt được) là từ rất hữu ích trong văn hóa nhặt được của rơi trả người mất ở Đài Loan.",
                  tl: "Napakabait! Madalas gamitin ang 撿到 (nakapulot) sa Taiwan."
                }
              },
              {
                correct: false,
                zh: "我要一杯大杯冰拿鐵。",
                pinyin: "Wǒ yào yì bēi dàbēi bīng nátiě.",
                en: "I'd like a large iced latte.",
                id: "Saya mau satu es latte ukuran besar.",
                vi: "Tôi muốn một ly latte đá cỡ lớn.",
                tl: "Isang large iced latte po.",
                feedback: {
                  en: "Officer Lin laughs — no coffee counter here! Tell the officer you found a phone (撿到一支手機).",
                  id: "Petugas Lin tertawa — bukan kedai kopi! Katakan Anda menemukan ponsel (撿到一支手機).",
                  vi: "Cảnh sát Lâm bật cười — đây không bán cà phê! Hãy nói bạn nhặt được điện thoại (撿到一支手機).",
                  tl: "Natawa si Opisyal Lin — walang kape rito! Sabihing nakapulot ka ng cellphone (撿到一支手機)."
                }
              }
            ]
          },
          {
            id: "pol3_t2",
            mood: "happy",
            npc: {
              zh: "你真的太熱心了！失主一定會很開心。請問這支手機是在哪個公園撿到的？",
              pinyin: "Nǐ zhēn de tài rèxīn le! Shīzhǔ yídìng huì hěn kāixīn. Qǐngwèn zhè zhī shǒujī shì zài nǎge gōngyuán jiǎndào de?",
              en: "That's so kind of you! The owner will be thrilled. Which park did you find this phone in?",
              id: "Anda baik sekali! Pemiliknya pasti sangat senang. Di taman mana Anda menemukan ponsel ini?",
              vi: "Bạn thật tốt bụng! Chủ nhân chắc chắn sẽ rất vui. Bạn nhặt được điện thoại ở công viên nào vậy?",
              tl: "Napakabait niyo po! Matutuwa sigurado ang may-ari. Saang parke niyo po ito napulot?"
            },
            choices: [
              {
                correct: true,
                zh: "在潭子運動公園那裡，大概十分鐘前撿到的。",
                pinyin: "Zài Tánzi Yùndòng Gōngyuán nàlǐ, dàgài shí fēnzhōng qián jiǎndào de.",
                en: "At Tanzi Sports Park, about ten minutes ago.",
                id: "Di Taman Olahraga Tanzi, sekitar sepuluh menit yang lalu.",
                vi: "Ở Công viên Thể thao Tanzi, khoảng mười phút trước.",
                tl: "Sa Tanzi Sports Park, mga sampung minuto na ang nakalipas.",
                feedback: {
                  en: "Clear and helpful! Recording the exact place and time helps match it to the owner immediately.",
                  id: "Jelas dan membantu! Mencatat tempat dan waktu memudahkan polisi mengembalikannya ke pemilik.",
                  vi: "Rất rõ ràng! Ghi lại nơi và giờ nhặt được giúp trả lại chủ nhân rất nhanh.",
                  tl: "Malinaw! Madaling maibabalik sa may-ari kapag may lugar at oras."
                }
              },
              {
                correct: false,
                zh: "我對藥物沒有過敏。",
                pinyin: "Wǒ duì yàowù méiyǒu guòmǐn.",
                en: "I don't have any drug allergies.",
                id: "Saya tidak punya alergi obat.",
                vi: "Tôi không bị dị ứng thuốc.",
                tl: "Wala po akong allergy sa gamot.",
                feedback: {
                  en: "Tell Officer Lin which park you found the phone in!",
                  id: "Beri tahu Petugas Lin di taman mana ponsel itu ditemukan!",
                  vi: "Hãy cho cảnh sát biết bạn nhặt được điện thoại ở công viên nào nhé!",
                  tl: "Sabihin kay Opisyal Lin kung saang parke mo napulot ang cellphone!"
                }
              }
            ]
          },
          {
            id: "pol3_t3",
            mood: "helpful",
            npc: {
              zh: "好的，我登記好了。對了，我看你剛來台灣不久，知道遇到緊急情況要打什麼電話嗎？",
              pinyin: "Hǎo de, wǒ dēngjì hǎo le. Duìle, wǒ kàn nǐ gāng lái Táiwān bùjiǔ, zhīdào yùdào jǐnjí qíngkuàng yào dǎ shénme diànhuà ma?",
              en: "Great, I've logged it. By the way, since you're fairly new to Taiwan, do you know which numbers to call in an emergency?",
              id: "Baik, sudah saya catat. Oh ya, karena Anda cukup baru di Taiwan, tahukah nomor telepon darurat di sini?",
              vi: "Được rồi, tôi đã ghi sổ. Nhân tiện, vì bạn mới đến Đài Loan, bạn có biết số điện thoại khẩn cấp cần gọi không?",
              tl: "Sige po, nailista na. Nga pala, dahil bago ka pa sa Taiwan, alam mo ba kung anong numero ang tatawagan sa emergency?"
            },
            choices: [
              {
                correct: true,
                zh: "請問警察和救護車是幾號？有外語諮詢專線嗎？",
                pinyin: "Qǐngwèn jǐngchá hé jiùhùchē shì jǐ hào? Yǒu wàiyǔ zīxún zhuānxiàn ma?",
                en: "What are the numbers for police and ambulance? Is there a foreign-language hotline?",
                id: "Nomor polisi dan ambulans berapa? Apakah ada hotline konsultasi bahasa asing?",
                vi: "Xin hỏi số cảnh sát và xe cứu thương là bao nhiêu? Có đường dây nóng tiếng nước ngoài không?",
                tl: "Ano po ang numero ng pulis at ambulansya? May hotline po ba para sa ibang wika?",
                feedback: {
                  en: "Essential knowledge for every new resident in Taiwan!",
                  id: "Pengetahuan wajib bagi setiap pendatang baru di Taiwan!",
                  vi: "Kiến thức cực kỳ cần thiết cho mọi người mới sống tại Đài Loan!",
                  tl: "Napakahalagang impormasyon para sa lahat ng nakatira sa Taiwan!"
                }
              },
              {
                correct: false,
                zh: "發票要存載具。",
                pinyin: "Fāpiào yào cún zàijù.",
                en: "Save the receipt to my carrier.",
                id: "Simpan struk ke kode batang.",
                vi: "Lưu hóa đơn vào mã điện tử.",
                tl: "I-save ang resibo sa digital carrier.",
                feedback: {
                  en: "Ask Officer Lin about emergency numbers and the foreign-language hotline!",
                  id: "Tanyakan Petugas Lin tentang nomor darurat dan hotline bahasa asing!",
                  vi: "Hãy hỏi cảnh sát về số khẩn cấp và đường dây nóng ngoại ngữ nhé!",
                  tl: "Itanong kay Opisyal Lin ang mga emergency number at hotline!"
                }
              }
            ]
          },
          {
            id: "pol3_t4",
            mood: "helpful",
            npc: {
              zh: "報警打 110，叫救護車打 119。如果是生活或工作需要翻譯幫忙，24 小時都可以免費打 1955 諮詢專線喔！",
              pinyin: "Bàojǐng dǎ yāo-yāo-líng, jiào jiùhùchē dǎ yāo-yāo-jiǔ. Rúguǒ shì shēnghuó huò gōngzuò xūyào fānyì bāngmáng, èrshísì xiǎoshí dōu kěyǐ miǎnfèi dǎ 1955 zīxún zhuānxiàn o!",
              en: "Call 110 for police and 119 for an ambulance. For life or work translation help, you can call the free 24/7 1955 hotline anytime!",
              id: "Polisi hubungi 110, ambulans 119. Untuk bantuan penerjemah hidup atau kerja, hubungi hotline gratis 1955 kapan saja 24 jam!",
              vi: "Gọi cảnh sát bấm 110, gọi xe cứu thương bấm 119. Nếu cần hỗ trợ phiên dịch cuộc sống hay công việc, gọi miễn phí 1955 suốt 24/7 nhé!",
              tl: "110 para sa pulis at 119 para sa ambulansya. Para sa libreng tulong at translation 24/7, tumawag sa 1955 hotline!"
            },
            choices: [
              {
                correct: true,
                zh: "110、119 和 1955 諮詢專線！我馬上存進手機裡，太感謝您了！",
                pinyin: "110, 119 hé 1955 zīxún zhuānxiàn! Wǒ mǎshàng cún jìn shǒujī lǐ, tài gǎnxiè nín le!",
                en: "110, 119, and the 1955 hotline! I'll save them in my phone right away — thank you so much!",
                id: "110, 119, dan hotline 1955! Langsung saya simpan di HP, terima kasih banyak!",
                vi: "110, 119 và đường dây nóng 1955! Tôi lưu ngay vào điện thoại, cảm ơn chị nhiều lắm!",
                tl: "110, 119, at 1955 hotline! Ise-save ko agad sa phone ko — maraming salamat po!",
                feedback: {
                  en: "Brilliant! Saving 110, 119, and 1955 is one of the best safety steps in Taiwan.",
                  id: "Hebat! Menyimpan 110, 119, dan 1955 adalah langkah keamanan terbaik di Taiwan.",
                  vi: "Tuyệt vời! Lưu sẵn 110, 119 và 1955 là điều cực kỳ hữu ích khi sống ở Đài Loan.",
                  tl: "Magaling! Napakalaking tulong na naka-save sa phone ang 110, 119, at 1955."
                }
              }
            ]
          },
          {
            id: "pol3_t5",
            mood: "happy",
            npc: {
              zh: "不客氣，再次謝謝你把手機送過來！歡迎來到台灣，有需要隨時來找我們。",
              pinyin: "Búkèqi, zàicì xièxie nǐ bǎ shǒujī sòng guòlái! Huānyíng láidào Táiwān, yǒu xūyào suíshí lái zhǎo wǒmen.",
              en: "You're welcome, and thank you again for bringing the phone in! Welcome to Taiwan — come see us anytime you need help.",
              id: "Sama-sama, terima kasih sekali lagi sudah mengantar ponselnya! Selamat datang di Taiwan!",
              vi: "Không có gì, cảm ơn bạn một lần nữa vì đã mang điện thoại đến nộp! Chào mừng đến Đài Loan!",
              tl: "Walang anuman, salamat ulit sa pagdala ng cellphone! Maligayang pagdating sa Taiwan!"
            },
            choices: [
              {
                correct: true,
                zh: "謝謝林警官，再見！",
                pinyin: "Xièxie Lín jǐngguān, zàijiàn!",
                en: "Thank you Officer Lin, goodbye!",
                id: "Terima kasih Petugas Lin, sampai jumpa!",
                vi: "Cảm ơn cảnh sát Lâm, tạm biệt!",
                tl: "Salamat po Opisyal Lin, paalam!",
                feedback: {
                  en: "You mastered every Police Station scenario!",
                  id: "Anda telah menguasai semua skenario Kantor Polisi!",
                  vi: "Bạn đã hoàn thành xuất sắc mọi tình huống tại Đồn Cảnh Sát!",
                  tl: "Napagtagumpayan mo ang lahat ng kabanata sa Istasyon ng Pulis!"
                }
              }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // GAME 2: TANZI TRAIN STATION (潭子車站 — 台鐵・松竹轉乘台中捷運)
  // =========================================================================
  {
    id: "train_station",
    gamePage: "games/train-station.html",
    zh: "潭子車站",
    pinyin: "Tánzi Chēzhàn",
    characterId: "station_attendant",
    bgFile: "assets/backgrounds/train_station.jpg",
    themeColor: "#234a73",
    intro: {
      kicker: {
        en: "Tanzi, Taichung · Taiwan Railways (TRA)",
        id: "Tanzi, Taichung · Kereta Api Taiwan (TRA)",
        vi: "Tanzi, Đài Trung · Đường sắt Đài Loan (TRA)",
        tl: "Tanzi, Taichung · Taiwan Railways (TRA)"
      },
      welcomeZh: "歡迎來到潭子車站。",
      welcomePinyin: "Huānyíng láidào Tánzi Chēzhàn.",
      welcome: {
        en: "Welcome to Tanzi Train Station.",
        id: "Selamat datang di Stasiun Kereta Tanzi.",
        vi: "Chào mừng đến Ga Tàu Tanzi.",
        tl: "Maligayang pagdating sa Istasyon ng Tren sa Tanzi."
      },
      atmosphere: {
        en: "Catch a local train toward Taichung or Fengyuan, or transfer to the MRT at Songzhu.",
        id: "Naik kereta lokal ke Taichung atau Fengyuan, atau pindah MRT di Songzhu.",
        vi: "Đón tàu thường đi Đài Trung hay Phong Nguyên, hoặc chuyển sang MRT tại ga Songzhu.",
        tl: "Sumakay ng local train papuntang Taichung o Fengyuan, o lumipat sa MRT sa Songzhu."
      }
    },
    pocketItems: [
      {
        id: "item_trn_card",
        vocabId: "v_youyouka",
        zh: "悠遊卡",
        pinyin: "Yōuyóukǎ",
        label: { en: "EasyCard", id: "EasyCard", vi: "Thẻ EasyCard", tl: "EasyCard" },
        note: {
          en: "Tap at Tanzi Station TRA gates for local trains to Taichung or Fengyuan, and at Songzhu to ride Taichung MRT Green Line.",
          id: "Tempel di gerbang TRA Tanzi untuk kereta lokal ke Taichung atau Fengyuan, serta di Songzhu untuk MRT Jalur Hijau Taichung.",
          vi: "Quẹt tại cổng tàu TRA Tanzi để đi Đài Trung hoặc Phong Nguyên, và tại ga Songzhu để chuyển sang tuyến MRT Xanh lá Đài Trung.",
          tl: "I-tap sa TRA gate ng Tanzi papuntang Taichung o Fengyuan, at sa Songzhu para sa Taichung MRT Green Line."
        }
      },
      {
        id: "item_trn_ticket",
        vocabId: "v_chepiao",
        zh: "台鐵車票",
        pinyin: "Táitiě chēpiào",
        label: { en: "TRA Ticket", id: "Tiket TRA", vi: "Vé tàu TRA", tl: "Tiket ng TRA" },
        note: {
          en: "Shows your departure time, train number, car (車廂), and reserved seat for Express trains (自強號).",
          id: "Menampilkan jam berangkat, nomor kereta, gerbong (車廂), dan nomor kursi untuk kereta ekspres (自強號).",
          vi: "Ghi rõ giờ chạy, số chuyến, toa tàu (車廂) và số ghế của tàu nhanh (自強號).",
          tl: "Ipinapakita ang oras, numero ng tren, bagon (車廂), at upuan sa Express train (自強號)."
        }
      },
      {
        id: "item_trn_cash",
        vocabId: "v_jiazhi",
        zh: "現金一千元",
        pinyin: "xiànjīn yìqiān yuán",
        label: { en: "NT$1,000 Cash", id: "Tunai 1.000 NT", vi: "Tiền mặt 1.000 tệ", tl: "NT$1,000 Cash" },
        note: {
          en: "Use cash at the Tanzi ticket counter or vending machines to buy TRA tickets or top up your EasyCard.",
          id: "Gunakan uang tunai di loket Stasiun Tanzi atau mesin tiket untuk membeli tiket TRA atau isi saldo EasyCard.",
          vi: "Dùng tiền mặt tại quầy vé Ga Tanzi hoặc máy bán vé tự động để mua vé TRA hoặc nạp EasyCard.",
          tl: "Gamitin ang cash sa counter ng Tanzi Station o ticket machine para bumili ng tiket o magpa-load ng EasyCard."
        }
      }
    ],
    name: {
      en: "Tanzi Train Station",
      id: "Stasiun Kereta Tanzi",
      vi: "Ga Tàu Tanzi",
      tl: "Istasyon ng Tren sa Tanzi"
    },
    description: {
      en: "Take TRA local trains from Tanzi to Taichung or Fengyuan, transfer to Taichung MRT Green Line at Songzhu, top up EasyCard, and recover lost items.",
      id: "Naik kereta lokal TRA dari Tanzi ke Taichung atau Fengyuan, pindah ke MRT Jalur Hijau di Songzhu, isi EasyCard, dan cari barang tertinggal.",
      vi: "Đi tàu thường TRA từ Tanzi đến Đài Trung hoặc Phong Nguyên, chuyển sang MRT Xanh lá tại Songzhu, nạp EasyCard và tìm đồ thất lạc.",
      tl: "Sumakay ng TRA local train mula Tanzi papuntang Taichung o Fengyuan, lumipat sa Taichung MRT Green Line sa Songzhu, magpa-load ng EasyCard, at maghanap ng naiwang gamit."
    },
    hotspots: [
      {
        id: "hs_trn_sign",
        x: 64,
        y: 19,
        vocabId: "v_yuetai",
        labelZh: "潭子車站",
        pinyin: "Tánzi Chēzhàn",
        tip: {
          en: "Elevated Taiwan Railways (TRA) station in Tanzi, Taichung — Platform 1 goes North toward Fengyuan (北上 豐原), Platform 2 goes South toward Songzhu & Taichung (南下 台中).",
          id: "Stasiun layang Kereta Api Taiwan (TRA) di Tanzi, Taichung — Peron 1 ke Utara arah Fengyuan (北上), Peron 2 ke Selatan arah Songzhu & Taichung (南下).",
          vi: "Nhà ga trên cao Đường sắt Đài Loan (TRA) tại Tanzi, Đài Trung — Sân ga 1 hướng Bắc đi Phong Nguyên (北上), Sân ga 2 hướng Nam đi Songzhu & Đài Trung (南下).",
          tl: "Elevated Taiwan Railways (TRA) station sa Tanzi, Taichung — Platform 1 pahilaga sa Fengyuan (北上), Platform 2 patimog sa Songzhu at Taichung (南下)."
        }
      },
      {
        id: "hs_trn_board",
        x: 19,
        y: 35,
        vocabId: "v_zhuancheng",
        labelZh: "南下・北上時刻表",
        pinyin: "nánxià · běishàng shíkèbiǎo",
        tip: {
          en: "TRA departure screen showing Southbound (南下 → 松竹・台中) and Northbound (北上 → 豐原) Local Trains (區間車).",
          id: "Layar jadwal TRA menampilkan Kereta Lokal (區間車) arah Selatan (南下 → 松竹・台中) dan Utara (北上 → 豐原).",
          vi: "Bảng giờ tàu TRA hiển thị tàu thường (區間車) hướng Nam (南下 → 松竹・台中) và hướng Bắc (北上 → 豐原).",
          tl: "Departure board ng TRA na nagpapakita ng Southbound (南下 → 松竹・台中) at Northbound (北上 → 豐原) Local Trains (區間車)."
        }
      },
      {
        id: "hs_trn_card",
        x: 19,
        y: 53,
        vocabId: "v_chepiao",
        labelZh: "自動售票機",
        pinyin: "zìdòng shòupiàojī",
        tip: {
          en: "Self-service TRA ticket machines — buy paper tickets or tap to top up your EasyCard (悠遊卡加值) with cash.",
          id: "Mesin tiket mandiri TRA — beli tiket kertas atau isi saldo EasyCard (悠遊卡加值) dengan uang tunai.",
          vi: "Máy bán vé tự động TRA — mua vé giấy hoặc nạp tiền mặt vào thẻ EasyCard (悠遊卡加值).",
          tl: "Self-service TRA ticket machines — bumili ng tiket o magpa-load ng EasyCard (悠遊卡加值) gamit ang cash."
        }
      },
      {
        id: "hs_trn_gates",
        x: 91,
        y: 65,
        vocabId: "v_youyouka",
        labelZh: "悠遊卡感應閘門",
        pinyin: "Yōuyóukǎ gǎnyìng zhámén",
        tip: {
          en: "Tap your EasyCard here when entering and exiting Tanzi Station — works directly on all TRA Local Trains (區間車)!",
          id: "Tempelkan EasyCard di sini saat masuk dan keluar Stasiun Tanzi — langsung berlaku untuk semua Kereta Lokal TRA (區間車)!",
          vi: "Chạm thẻ EasyCard khi vào và ra Ga Tanzi — dùng trực tiếp cho mọi chuyến tàu thường TRA (區間車)!",
          tl: "I-tap ang EasyCard pagpasok at paglabas ng Tanzi Station — puwede sa lahat ng TRA Local Trains (區間車)!"
        }
      }
    ],
    episodes: [
      // --- Train Chapter 1 (5 turns) — Authentic Tanzi TRA -> Songzhu MRT Green Line / Taichung Station ---
      {
        id: "train_directions_transfer",
        characterId: "station_attendant",
        zhTitle: "潭子搭火車與松竹站轉乘捷運",
        title: {
          en: "Chapter 1: TRA from Tanzi & MRT Transfer at Songzhu",
          id: "Bab 1: Kereta TRA Tanzi & Pindah MRT di Songzhu",
          vi: "Chương 1: Tàu TRA Tanzi & Chuyển Tuyến MRT Songzhu",
          tl: "Kabanata 1: TRA mula Tanzi at Paglipat sa MRT sa Songzhu"
        },
        vocabIds: ["v_jieyun", "v_yuetai", "v_zhuancheng", "v_chukou"],
        culturalTip: {
          en: "Tanzi Station (潭子車站) is a Taiwan Railways (TRA) station. To ride the Taichung MRT Green Line (台中捷運綠線), take a Southbound Local Train 2 stops (~4 min) to Songzhu Station (松竹站) and walk the indoor skybridge to transfer — and remember no eating or drinking inside the MRT!",
          id: "Stasiun Tanzi (潭子車站) adalah stasiun TRA. Untuk naik MRT Jalur Hijau Taichung, naik kereta lokal arah Selatan 2 stasiun (~4 menit) ke Stasiun Songzhu (松竹站) lalu berjalan lewat jembatan penghubung — ingat, dilarang makan/minum di dalam MRT!",
          vi: "Ga Tanzi (潭子車站) là ga tàu hỏa TRA. Để đi tuyến MRT Xanh lá Đài Trung, hãy đi tàu thường hướng Nam 2 trạm (~4 phút) đến Ga Songzhu (松竹站) rồi qua cầu nối trong nhà để chuyển tuyến — nhớ không ăn uống trong MRT nhé!",
          tl: "Istasyon ng Taiwan Railways (TRA) ang Tanzi Station (潭子車站). Para makasakay ng Taichung MRT Green Line, sumakay ng Southbound Local Train ng 2 istasyon (~4 min) papuntang Songzhu Station (松竹站) at dumaan sa indoor walkway — bawal kumain o uminom sa loob ng MRT!"
        },
        turns: [
          {
            id: "trn1_t1",
            mood: "helpful",
            npc: {
              zh: "您好，這裡是潭子車站服務台，請問您今天要去哪裡呢？",
              pinyin: "Nínhǎo, zhèlǐ shì Tánzi Chēzhàn fúwùtái, qǐngwèn nín jīntiān yào qù nǎlǐ ne?",
              en: "Hello, this is the Tanzi Station information counter. Where are you heading today?",
              id: "Halo, ini konter informasi Stasiun Tanzi. Anda mau pergi ke mana hari ini?",
              vi: "Xin chào, đây là quầy thông tin Ga Tanzi. Hôm nay bạn muốn đi đâu ạ?",
              tl: "Magandang araw, ito po ang Tanzi Station information counter. Saan po kayo pupunta?"
            },
            choices: [
              {
                correct: true,
                zh: "請問從潭子車站去台中市政府，要怎麼轉乘捷運？",
                pinyin: "Qǐngwèn cóng Tánzi Chēzhàn qù Táizhōng Shìzhèngfǔ, yào zěnme zhuǎnchéng jiéyùn?",
                en: "Excuse me, how do I transfer to the MRT from Tanzi Station to reach Taichung City Hall?",
                id: "Permisi, bagaimana cara pindah ke MRT dari Stasiun Tanzi menuju Balai Kota Taichung?",
                vi: "Xin hỏi từ Ga Tanzi đi Tòa thị chính Đài Trung thì chuyển sang MRT như thế nào ạ?",
                tl: "Mawalang-galang po, paano po lumipat sa MRT mula Tanzi Station papuntang Taichung City Hall?",
                feedback: {
                  en: "Spot on! Asking how to transfer (怎麼轉乘) is the key phrase for combining TRA trains with Taichung MRT.",
                  id: "Tepat sekali! Menanyakan cara pindah jalur (怎麼轉乘) sangat penting untuk menggabungkan TRA dan MRT Taichung.",
                  vi: "Rất chuẩn! Hỏi cách chuyển tuyến (怎麼轉乘) cực kỳ hữu ích khi kết hợp tàu TRA và MRT Đài Trung.",
                  tl: "Tama! Napakahalaga ng 怎麼轉乘 (paano lumipat) kapag magko-commute mula TRA papuntang Taichung MRT."
                }
              },
              {
                correct: false,
                zh: "您好，我要掛號看感冒。",
                pinyin: "Nínhǎo, wǒ yào guàhào kàn gǎnmào.",
                en: "Hello, I want to register for a cold checkup.",
                id: "Halo, saya mau daftar periksa flu.",
                vi: "Xin chào, tôi muốn đăng ký khám cảm cúm.",
                tl: "Magpaparehistro po ako para magpatingin sa sipon.",
                feedback: {
                  en: "You're at Tanzi Train Station! Ask Attendant Chen how to transfer to the MRT to reach Taichung City Hall.",
                  id: "Anda di Stasiun Kereta Tanzi! Tanyakan cara pindah ke MRT menuju Balai Kota Taichung.",
                  vi: "Bạn đang ở Ga Tanzi! Hãy hỏi cách chuyển tuyến MRT để đi Tòa thị chính Đài Trung.",
                  tl: "Nasa Tanzi Train Station ka! Itanong kung paano lumipat sa MRT papuntang Taichung City Hall."
                }
              }
            ]
          },
          {
            id: "trn1_t2",
            mood: "helpful",
            npc: {
              zh: "請到第二月台搭南下區間車，坐兩站到松竹站下車，再走連通道轉乘台中捷運綠線。",
              pinyin: "Qǐng dào dì èr yuètái dā nánxià qūjiānchē, zuò liǎng zhàn dào Sōngzhú zhàn xiàchē, zài zǒu liántōngdào zhuǎnchéng Táizhōng jiéyùn lǜxiàn.",
              en: "Please go to Platform 2 for a Southbound Local Train. Ride 2 stops to Songzhu Station, then walk the indoor skybridge to transfer to the Taichung MRT Green Line.",
              id: "Ke Peron 2 naik Kereta Lokal arah Selatan. Lewati 2 stasiun, turun di Stasiun Songzhu, lalu jalan lewat lorong penghubung ke MRT Jalur Hijau Taichung.",
              vi: "Đến Sân ga 2 đi tàu thường hướng Nam. Đi 2 trạm xuống ở Ga Songzhu, rồi đi theo lối nối để chuyển sang tuyến MRT Xanh lá Đài Trung.",
              tl: "Pumunta sa Platform 2 para sa Southbound Local Train. Sumakay ng 2 istasyon, bumaba sa Songzhu Station, tapos dumaan sa indoor walkway papuntang Taichung MRT Green Line."
            },
            choices: [
              {
                correct: true,
                zh: "請問在松竹站轉乘捷運綠線後，要往哪個方向坐幾站？",
                pinyin: "Qǐngwèn zài Sōngzhú zhàn zhuǎnchéng jiéyùn lǜxiàn hòu, yào wǎng nǎge fāngxiàng zuò jǐ zhàn?",
                en: "After transferring to the MRT Green Line at Songzhu, which direction and how many stops is it?",
                id: "Setelah pindah ke MRT Jalur Hijau di Songzhu, arah mana dan berapa stasiun lagi?",
                vi: "Sau khi chuyển sang MRT Xanh lá ở Songzhu, đi hướng nào và mấy trạm nữa ạ?",
                tl: "Pagkatapos lumipat sa MRT Green Line sa Songzhu, saang direksyon at ilang istasyon pa po?",
                feedback: {
                  en: "Great question! Always checking 往哪個方向 (which direction) and 坐幾站 (how many stops) keeps every transfer stress-free.",
                  id: "Pertanyaan bagus! Menanyakan arah dan jumlah stasiun membuat transit jadi tenang.",
                  vi: "Câu hỏi rất hay! Hỏi rõ hướng đi và số trạm giúp bạn chuyển tuyến tự tin.",
                  tl: "Magandang tanong! Laging i-check ang direksyon at bilang ng istasyon."
                }
              },
              {
                correct: false,
                zh: "這個便當可以幫我微波嗎？",
                pinyin: "Zhège biàndāng kěyǐ bāng wǒ wéibō ma?",
                en: "Can you microwave this bento for me?",
                id: "Bisakah nasi kotak ini dihangatkan?",
                vi: "Hộp cơm này có thể hâm nóng giúp tôi không?",
                tl: "Puwede po bang paki-microwave itong bento?",
                feedback: {
                  en: "Save the bento for the convenience store! Ask which direction and how many stops after transferring at Songzhu.",
                  id: "Simpan nasi kotaknya untuk minimarket! Tanyakan arah dan jumlah stasiun setelah pindah di Songzhu.",
                  vi: "Để cơm hộp cho cửa hàng tiện lợi nhé! Hãy hỏi hướng đi và số trạm sau khi chuyển ở Songzhu.",
                  tl: "Sa convenience store ang bento! Itanong ang direksyon at bilang ng istasyon mula Songzhu."
                }
              }
            ]
          },
          {
            id: "trn1_t3",
            mood: "helpful",
            npc: {
              zh: "往高鐵台中站方向坐六站就到市政府站了，大約十五分鐘。如果要去台中車站，搭南下火車直達更快，只要十二分鐘！",
              pinyin: "Wǎng Gāotiě Táizhōng zhàn fāngxiàng zuò liù zhàn jiù dào Shìzhèngfǔ zhàn le, dàyuē shíwǔ fēnzhōng. Rúguǒ yào qù Táizhōng Chēzhàn, dā nánxià huǒchē zhídá gèng kuài, zhǐyào shí'èr fēnzhōng!",
              en: "Ride 6 stops toward HSR Taichung Station to reach City Hall, about 15 minutes. And if you ever head to Taichung Main Station, staying on the Southbound train goes direct in 12 minutes!",
              id: "Naik 6 stasiun ke arah Stasiun HSR Taichung menuju Balai Kota, sekitar 15 menit. Kalau ke Stasiun Taichung, langsung naik kereta arah Selatan lebih cepat, cuma 12 menit!",
              vi: "Đi 6 trạm hướng Ga HSR Đài Trung là tới ga Tòa thị chính, khoảng 15 phút. Còn nếu đi Ga Đài Trung thì đi thẳng tàu hướng Nam nhanh hơn, chỉ 12 phút!",
              tl: "Sumakay ng 6 na istasyon papuntang HSR Taichung para sa City Hall, mga 15 minuto. Kung pupunta naman sa Taichung Station, diretso lang ang Southbound train nang 12 minuto!"
            },
            choices: [
              {
                correct: true,
                zh: "原來如此！請問在松竹站轉乘時，出站跟電梯好找嗎？",
                pinyin: "Yuánlái rúcǐ! Qǐngwèn zài Sōngzhú zhàn zhuǎnchéng shí, chūzhàn gēn diàntī hǎozhǎo ma?",
                en: "I see! When transferring at Songzhu Station, are the exit and elevators easy to find?",
                id: "Oh begitu! Saat pindah di Stasiun Songzhu, apakah pintu keluar dan lift mudah ditemukan?",
                vi: "Ra vậy! Khi chuyển tuyến ở Ga Songzhu, lối ra và thang máy có dễ tìm không ạ?",
                tl: "Ganun pala! Kapag lumilipat sa Songzhu Station, madali po bang hanapin ang exit at elevator?",
                feedback: {
                  en: "Super practical! Asking about 出站 (exiting) and 電梯 (elevators) helps when carrying luggage or strollers.",
                  id: "Sangat praktis! Menanyakan pintu keluar dan lift berguna saat membawa barang.",
                  vi: "Rất thiết thực! Hỏi về lối ra và thang máy giúp ích nhiều khi mang hành lý.",
                  tl: "Napakapraktikal! Malaking tulong malaman ang exit at elevator lalo na kung may bagahe."
                }
              },
              {
                correct: false,
                zh: "我的錢包不見了。",
                pinyin: "Wǒ de qiánbāo bújiàn le.",
                en: "My wallet is missing.",
                id: "Dompet saya hilang.",
                vi: "Ví của tôi bị mất rồi.",
                tl: "Nawawala ang pitaka ko.",
                feedback: {
                  en: "Your wallet is safe! Ask Attendant Chen if the exit and elevators at Songzhu are easy to find.",
                  id: "Dompet Anda aman! Tanyakan apakah pintu keluar dan lift di Songzhu mudah ditemukan.",
                  vi: "Ví của bạn vẫn an toàn! Hãy hỏi lối ra và thang máy ở Songzhu có dễ tìm không.",
                  tl: "Ligtas ang pitaka mo! Itanong kung madaling hanapin ang exit at elevator sa Songzhu."
                }
              }
            ]
          },
          {
            id: "trn1_t4",
            mood: "happy",
            npc: {
              zh: "非常好找！在松竹站先刷卡出火車站，跟著綠色的「台中捷運」指標走兩分鐘就到，沿路都有電梯和手扶梯。",
              pinyin: "Fēicháng hǎozhǎo! Zài Sōngzhú zhàn xiān shuākǎ chū huǒchēzhàn, gēnzhe lǜsè de 'Táizhōng Jiéyùn' zhǐbiāo zǒu liǎng fēnzhōng jiù dào, yánlù dōu yǒu diàntī hé shǒufútī.",
              en: "Very easy to find! Tap out of the TRA station at Songzhu, follow the green 'Taichung MRT' signs for 2 minutes — there are elevators and escalators the whole way.",
              id: "Sangat mudah! Keluar gerbang TRA di Songzhu, ikuti papan hijau 'Taichung MRT' selama 2 menit — tersedia lift dan eskalator di sepanjang jalan.",
              vi: "Rất dễ tìm! Quẹt thẻ ra khỏi ga TRA ở Songzhu, đi theo biển chỉ dẫn màu xanh 'Taichung MRT' khoảng 2 phút là tới, dọc đường đều có thang máy và thang cuốn.",
              tl: "Napakadaling hanapin! Mag-tap out muna sa TRA gate sa Songzhu, sundan ang berdeng karatula ng 'Taichung MRT' nang 2 minuto — may elevator at escalator sa daan."
            },
            choices: [
              {
                correct: true,
                zh: "第二月台搭南下區間車，松竹站出站轉綠線。請問台鐵跟捷運都可以直接刷悠遊卡嗎？",
                pinyin: "Dì èr yuètái dā nánxià qūjiānchē, Sōngzhú zhàn chūzhàn zhuǎn lǜxiàn. Qǐngwèn Táitiě gēn jiéyùn dōu kěyǐ zhíjiē shuā Yōuyóukǎ ma?",
                en: "Platform 2 Southbound local train, exit at Songzhu for Green Line. Can I tap my EasyCard for both TRA and the MRT?",
                id: "Peron 2 kereta lokal arah Selatan, keluar di Songzhu pindah Jalur Hijau. Bisa pakai EasyCard untuk TRA dan MRT?",
                vi: "Sân ga 2 tàu thường hướng Nam, ra ở Songzhu chuyển Tuyến Xanh lá. Có thể dùng EasyCard cho cả TRA và MRT không ạ?",
                tl: "Platform 2 Southbound local train, labas sa Songzhu papuntang Green Line. Puwede po bang EasyCard sa parehong TRA at MRT?",
                feedback: {
                  en: "Flawless recap + EasyCard check! One EasyCard works across TRA local trains, Taichung MRT, and Taichung buses.",
                  id: "Ringkasan sempurna! Satu EasyCard berlaku untuk kereta lokal TRA, MRT Taichung, dan bus Taichung.",
                  vi: "Tóm tắt hoàn hảo! Một thẻ EasyCard dùng được cho cả tàu TRA, MRT Đài Trung và xe buýt Đài Trung.",
                  tl: "Perpektong pag-uulit! Isang EasyCard lang ang kailangan para sa TRA, Taichung MRT, at bus."
                }
              }
            ]
          },
          {
            id: "trn1_t5",
            mood: "happy",
            npc: {
              zh: "都可以喔！同一張悠遊卡進閘門就可以了。不過記得台中捷運站內不能吃東西或喝水喔。祝您旅途愉快！",
              pinyin: "Dōu kěyǐ o! Tóng yì zhāng Yōuyóukǎ jìn zhámén jiù kěyǐ le. Búguò jìde Táizhōng jiéyùnzhàn nèi bùnéng chī dōngxi huò hēshuǐ o. Zhù nín lǚtú yúkuài!",
              en: "Yes, both! Just tap the same EasyCard at the gates. Remember no eating or drinking inside Taichung MRT stations. Have a nice trip!",
              id: "Dua-duanya bisa! Pakai EasyCard yang sama di gerbang. Ingat, dilarang makan dan minum di dalam MRT Taichung ya. Selamat jalan!",
              vi: "Đều được ạ! Quẹt cùng một thẻ EasyCard là xong. Nhưng nhớ không ăn uống trong ga MRT Đài Trung nhé. Chúc bạn đi vui vẻ!",
              tl: "Opo, pareho! I-tap lang ang parehong EasyCard sa gate. Paalala lang po, bawal kumain o uminom sa loob ng Taichung MRT. Ingat sa biyahe!"
            },
            choices: [
              {
                correct: true,
                zh: "好的，我知道了，謝謝站務員！",
                pinyin: "Hǎo de, wǒ zhīdào le, xièxie zhànwùyuán!",
                en: "Okay, got it — thank you, Attendant!",
                id: "Baik, saya mengerti, terima kasih petugas!",
                vi: "Vâng, tôi hiểu rồi, cảm ơn nhân viên nhà ga!",
                tl: "Sige po, naintindihan ko, salamat po!",
                feedback: {
                  en: "Chapter 1 complete! Ready to buy a cross-city Express train ticket from Tanzi next?",
                  id: "Bab 1 selesai! Siap belajar membeli tiket kereta ekspres antar kota dari Tanzi berikutnya?",
                  vi: "Hoàn thành Chương 1! Sẵn sàng mua vé tàu nhanh liên tỉnh từ Tanzi ở chương tiếp theo chưa?",
                  tl: "Tapos na ang Kabanata 1! Handa na sa pagbili ng tiket ng Express train mula Tanzi?"
                }
              }
            ]
          }
        ]
      },
      // --- Train Chapter 2 (5 turns) — Authentic Tanzi Local Train + Cross-City Express Ticket & EasyCard Top-Up ---
      {
        id: "train_tickets_easycard",
        characterId: "station_attendant",
        zhTitle: "買台鐵車票與悠遊卡加值",
        title: {
          en: "Chapter 2: Buying TRA Tickets & EasyCard Top-Up",
          id: "Bab 2: Beli Tiket TRA & Isi Saldo EasyCard",
          vi: "Chương 2: Mua Vé Tàu TRA & Nạp Thẻ EasyCard",
          tl: "Kabanata 2: Pagbili ng Tiket ng TRA at EasyCard Load"
        },
        vocabIds: ["v_chepiao", "v_dancheng", "v_youyouka", "v_jiazhi", "v_chexiang"],
        culturalTip: {
          en: "Only TRA Local Trains (區間車) stop at Tanzi Station! For long-distance Express trains (自強號) to Taipei or Kaohsiung, buy your reserved ticket right at the Tanzi counter, then hop a quick Local Train (~10 min) north to Fengyuan (豐原) or south to Taichung Station (台中車站) to board.",
          id: "Di Stasiun Tanzi hanya berhenti Kereta Lokal (區間車)! Untuk kereta ekspres jarak jauh (自強號) ke Taipei atau Kaohsiung, beli tiket kursi di loket Tanzi lalu naik kereta lokal (~10 menit) ke Fengyuan (豐原) atau Stasiun Taichung (台中車站).",
          vi: "Ga Tanzi chỉ có tàu thường (區間車) dừng! Nếu đi tàu nhanh (自強號) đường dài tới Đài Bắc hay Cao Hùng, bạn vẫn mua vé đặt chỗ ngay tại quầy Ga Tanzi, rồi đi tàu thường (~10 phút) lên Phong Nguyên (豐原) hoặc xuống Ga Đài Trung (台中車站) để đổi tàu.",
          tl: "TRA Local Trains (區間車) lang ang humihinto sa Tanzi Station! Para sa malayuang Express train (自強號) papuntang Taipei o Kaohsiung, bumili ng tiket sa counter ng Tanzi at sumakay muna ng Local Train (~10 min) papuntang Fengyuan (豐原) o Taichung Station (台中車站)."
        },
        turns: [
          {
            id: "trn2_t1",
            mood: "helpful",
            npc: {
              zh: "您好！請問要買火車票，還是幫悠遊卡加值呢？",
              pinyin: "Nínhǎo! Qǐngwèn yào mǎi huǒchēpiào, háishì bāng Yōuyóukǎ jiāzhí ne?",
              en: "Hello! Would you like to buy a train ticket, or top up your EasyCard?",
              id: "Halo! Mau beli tiket kereta, atau isi saldo EasyCard?",
              vi: "Xin chào! Bạn muốn mua vé tàu hỏa hay nạp tiền thẻ EasyCard?",
              tl: "Magandang araw! Bibili po ba ng tiket ng tren, o magpapa-load ng EasyCard?"
            },
            choices: [
              {
                correct: true,
                zh: "我想買一張去台北的自強號車票，也想幫悠遊卡加值五百塊。",
                pinyin: "Wǒ xiǎng mǎi yì zhāng qù Táiběi de Zìqiánghào chēpiào, yě xiǎng bāng Yōuyóukǎ jiāzhí wǔbǎi kuài.",
                en: "I'd like to buy one Express train ticket to Taipei, and also top up my EasyCard with NT$500.",
                id: "Saya mau beli satu tiket kereta ekspres ke Taipei, dan juga isi saldo EasyCard 500 NT.",
                vi: "Tôi muốn mua một vé tàu nhanh đi Đài Bắc, và cũng muốn nạp 500 Đài tệ vào thẻ EasyCard.",
                tl: "Bibili po ako ng isang tiket ng Express train papuntang Taipei, at magpapa-load din ng 500 NT sa EasyCard.",
                feedback: {
                  en: "Super smooth! Notice 一張 (yì zhāng) is the measure word for tickets, and you can buy tickets departing from Fengyuan or Taichung right at Tanzi Station!",
                  id: "Sangat lancar! Anda bisa langsung beli tiket kereta ekspres dari Fengyuan atau Taichung di loket Stasiun Tanzi!",
                  vi: "Rất trôi chảy! Bạn có thể mua vé tàu nhanh khởi hành từ Phong Nguyên hoặc Đài Trung ngay tại quầy Ga Tanzi!",
                  tl: "Napakagaling! Puwedeng bumili ng Express train ticket mula Fengyuan o Taichung direkta sa counter ng Tanzi!"
                }
              },
              {
                correct: false,
                zh: "我要領藥，這是我的健保卡。",
                pinyin: "Wǒ yào lǐngyào, zhè shì wǒ de jiànbǎokǎ.",
                en: "I want to pick up medicine; here is my NHI card.",
                id: "Saya mau ambil obat, ini kartu NHI saya.",
                vi: "Tôi muốn lấy thuốc, đây là thẻ bảo hiểm y tế của tôi.",
                tl: "Kukuha po ako ng gamot, ito ang NHI card ko.",
                feedback: {
                  en: "That's for the pharmacy! Ask for an Express train ticket to Taipei and an EasyCard top-up.",
                  id: "Itu untuk apotek! Minta tiket kereta ekspres ke Taipei dan isi saldo EasyCard.",
                  vi: "Đó là ở hiệu thuốc! Hãy mua vé tàu nhanh đi Đài Bắc và nạp thẻ EasyCard nhé.",
                  tl: "Para sa botika iyan! Bumili ng Express train ticket papuntang Taipei at magpa-load ng EasyCard."
                }
              }
            ]
          },
          {
            id: "trn2_t2",
            mood: "helpful",
            npc: {
              zh: "沒問題！潭子站只有區間車停靠，您可以先北上坐兩站到豐原站轉搭自強號。請問要買單程票還是來回票？",
              pinyin: "Méi wèntí! Tánzi zhàn zhǐyǒu qūjiānchē tíngkào, nín kěyǐ xiān běishàng zuò liǎng zhàn dào Fēngyuán zhàn zhuǎndā Zìqiánghào. Qǐngwèn yào mǎi dānchéngpiào háishì láihuípiào?",
              en: "No problem! Only local trains stop at Tanzi, so you can ride Northbound 2 stops to Fengyuan Station to board the Express. Would you like a one-way or round-trip ticket?",
              id: "Siap! Stasiun Tanzi hanya disinggahi kereta lokal, jadi Anda bisa naik arah Utara 2 stasiun ke Fengyuan lalu pindah kereta ekspres. Mau tiket sekali jalan atau pulang-pergi?",
              vi: "Được ngay! Ga Tanzi chỉ có tàu thường dừng, bạn đi hướng Bắc 2 trạm đến Ga Phong Nguyên rồi đổi sang tàu nhanh nhé. Bạn muốn mua vé một chiều hay khứ hồi?",
              tl: "Walang problema! Local train lang ang humihinto sa Tanzi, kaya sumakay muna pahilaga ng 2 istasyon sa Fengyuan Station para sa Express. One-way po ba o round-trip?"
            },
            choices: [
              {
                correct: true,
                zh: "單程票就好，請給我從豐原出發、最快一班有座位的車票。",
                pinyin: "Dānchéngpiào jiù hǎo, qǐng gěi wǒ cóng Fēngyuán chūfā, zuìkuài yì bān yǒu zuòwèi de chēpiào.",
                en: "One-way is fine — please give me the earliest train from Fengyuan that has an available seat.",
                id: "Sekali jalan saja, tolong berikan jadwal paling cepat dari Fengyuan yang masih ada kursi.",
                vi: "Vé một chiều thôi ạ, cho tôi chuyến sớm nhất xuất phát từ Phong Nguyên còn chỗ ngồi.",
                tl: "One-way lang po — pakibigay ang pinakamaagang biyahe mula Fengyuan na may bakanteng upuan.",
                feedback: {
                  en: "Pro phrase! 最快一班有座位的 (the earliest train with a seat) works at every TRA station in Taiwan.",
                  id: "Kalimat pro! 最快一班有座位的 sangat berguna di semua stasiun kereta Taiwan.",
                  vi: "Câu nói cực chuẩn! 最快一班有座位的 dùng được ở mọi nhà ga Đài Loan.",
                  tl: "Napakagaling na linya! Magagamit ito sa kahit anong istasyon ng tren sa Taiwan."
                }
              },
              {
                correct: false,
                zh: "不用購物袋，謝謝。",
                pinyin: "Búyòng gòuwùdài, xièxie.",
                en: "No shopping bag needed, thanks.",
                id: "Tidak perlu kantong belanja, terima kasih.",
                vi: "Không cần túi đựng đồ, cảm ơn.",
                tl: "Hindi na kailangan ng shopping bag, salamat.",
                feedback: {
                  en: "Tell Attendant Chen you want a one-way ticket (單程票) on the earliest train from Fengyuan with a seat!",
                  id: "Beri tahu Petugas Chen Anda mau tiket sekali jalan (單程票) dan kereta tercepat dari Fengyuan yang ada kursi!",
                  vi: "Hãy nói với nhân viên bạn mua vé một chiều (單程票) chuyến sớm nhất từ Phong Nguyên còn chỗ!",
                  tl: "Sabihin kay Staff Chen na one-way ticket (單程票) at pinakamaagang tren mula Fengyuan na may upuan!"
                }
              }
            ]
          },
          {
            id: "trn2_t3",
            mood: "helpful",
            npc: {
              zh: "兩點半從豐原有一班自強號，靠窗的座位。車票三百四十五塊，加上悠遊卡加值五百塊，總共八百四十五塊。",
              pinyin: "Liǎngdiǎn bàn cóng Fēngyuán yǒu yì bān Zìqiánghào, kàochuāng de zuòwèi. Chēpiào sānbǎi sìshíwǔ kuài, jiāshàng Yōuyóukǎ jiāzhí wǔbǎi kuài, zǒnggòng bābǎi sìshíwǔ kuài.",
              en: "There's a 2:30 Express from Fengyuan with a window seat. The ticket is NT$345 plus NT$500 EasyCard top-up — NT$845 total.",
              id: "Ada kereta ekspres jam 2:30 dari Fengyuan, kursi dekat jendela. Tiket 345 NT ditambah isi EasyCard 500 NT, total 845 NT.",
              vi: "Có chuyến tàu nhanh lúc 2 giờ rưỡi từ Phong Nguyên, ghế cạnh cửa sổ. Vé 345 tệ cộng nạp EasyCard 500 tệ, tổng cộng 845 tệ.",
              tl: "May 2:30 Express train mula Fengyuan, upuan sa tabi ng bintana. NT$345 ang tiket dagdag NT$500 sa EasyCard — NT$845 po lahat."
            },
            choices: [
              {
                correct: true,
                zh: "好，這是現金一千塊，還有我的悠遊卡。",
                pinyin: "Hǎo, zhè shì xiànjīn yìqiān kuài, háiyǒu wǒ de Yōuyóukǎ.",
                en: "Okay, here is NT$1,000 in cash, plus my EasyCard.",
                id: "Baik, ini uang tunai 1.000 NT, dan ini EasyCard saya.",
                vi: "Vâng, đây là 1.000 Đài tệ tiền mặt và thẻ EasyCard của tôi.",
                tl: "Sige po, ito ang NT$1,000 na cash at ang EasyCard ko.",
                feedback: {
                  en: "Clear and polite! Remember to place your EasyCard on the counter pad when topping up.",
                  id: "Jelas dan sopan! Letakkan EasyCard di alat pembaca saat isi saldo.",
                  vi: "Rất rõ ràng! Nhớ đặt thẻ EasyCard lên máy cảm biến khi nạp tiền nhé.",
                  tl: "Malinaw at magalang! Ilapag ang EasyCard sa reader habang nilo-load."
                }
              }
            ]
          },
          {
            id: "trn2_t4",
            mood: "helpful",
            npc: {
              zh: "找您一百五十五塊！這是您的車票跟悠遊卡。請問您知道在潭子要到哪個月台搭去豐原的區間車嗎？",
              pinyin: "Zhǎo nín yìbǎi wǔshíwǔ kuài! Zhè shì nín de chēpiào gēn Yōuyóukǎ. Qǐngwèn nín zhīdào zài Tánzi yào dào nǎge yuètái dā qù Fēngyuán de qūjiānchē ma?",
              en: "Here's your NT$155 change, ticket, and EasyCard! Do you know which platform at Tanzi goes north to Fengyuan?",
              id: "Kembaliannya 155 NT, ini tiket dan EasyCard Anda! Apakah Anda tahu peron mana di Tanzi untuk kereta ke Fengyuan?",
              vi: "Gửi bạn 155 tệ tiền thừa, vé tàu và thẻ EasyCard! Bạn có biết ở Ga Tanzi lên sân ga nào để đi Phong Nguyên không?",
              tl: "Ito po ang NT$155 na sukli, tiket, at EasyCard! Alam niyo po ba kung saang plataporma sa Tanzi ang papuntang Fengyuan?"
            },
            choices: [
              {
                correct: true,
                zh: "不太確定，請問往豐原是第幾月台？自強號是第幾車廂？",
                pinyin: "Bútài quèdìng, qǐngwèn wǎng Fēngyuán shì dì jǐ yuètái? Zìqiánghào shì dì jǐ chēxiāng?",
                en: "I'm not quite sure — which platform goes to Fengyuan, and which car is my Express seat in?",
                id: "Kurang yakin, arah Fengyuan peron nomor berapa? Dan kereta ekspres saya gerbong berapa?",
                vi: "Tôi chưa chắc lắm, hướng Phong Nguyên là sân ga số mấy, còn tàu nhanh là toa số mấy ạ?",
                tl: "Hindi po ako sigurado — anong plataporma papuntang Fengyuan, at anong bagon po sa Express train?",
                feedback: {
                  en: "Never hesitate to ask! 第幾月台 (which platform) and 第幾車廂 (which train car) save lots of rushing.",
                  id: "Jangan ragu bertanya! Menanyakan peron dan gerbong menghindari terburu-buru.",
                  vi: "Đừng ngại hỏi nhé! Biết trước số sân ga và số toa giúp bạn lên tàu thật thong thả.",
                  tl: "Huwag mahiyang magtanong! Mas madali ang pagsakay kapag alam ang plataporma at bagon."
                }
              },
              {
                correct: false,
                zh: "末三碼是 528。",
                pinyin: "Mò sānmǎ shì 528.",
                en: "The last 3 digits are 528.",
                id: "3 digit terakhirnya 528.",
                vi: "3 số cuối là 528.",
                tl: "528 ang huling 3 numero.",
                feedback: {
                  en: "That's for picking up a parcel! Ask Attendant Chen which platform (月台) and train car (車廂) to board.",
                  id: "Itu untuk ambil paket! Tanyakan peron (月台) dan gerbong (車廂) ke Petugas Chen.",
                  vi: "Đó là khi nhận hàng! Hãy hỏi sân ga (月台) và toa tàu (車廂) nhé.",
                  tl: "Para sa parcel iyan! Itanong kung aling plataporma (月台) at bagon (車廂)."
                }
              }
            ]
          },
          {
            id: "trn2_t5",
            mood: "happy",
            npc: {
              zh: "往豐原請到第一月台搭北上區間車，大概八分鐘就到了。自強號的座位在第三車廂 12 號，祝您一路順風！",
              pinyin: "Wǎng Fēngyuán qǐng dào dì yī yuètái dā běishàng qūjiānchē, dàgài bā fēnzhōng jiù dào le. Zìqiánghào de zuòwèi zài dì sān chēxiāng shí'èr hào, zhù nín yílù shùnfēng!",
              en: "For Fengyuan, go to Platform 1 for a Northbound Local Train — it takes about 8 minutes. Your Express seat is Car 3, Seat 12. Have a smooth journey!",
              id: "Ke Fengyuan silakan ke Peron 1 naik kereta lokal arah Utara, sekitar 8 menit. Kursi ekspres Anda di Gerbong 3 nomor 12. Semoga lancar!",
              vi: "Đi Phong Nguyên lên Sân ga 1 đi tàu thường hướng Bắc, khoảng 8 phút là tới. Ghế tàu nhanh của bạn ở Toa 3 số 12. Chúc thượng lộ bình an!",
              tl: "Papuntang Fengyuan, pumunta sa Platform 1 para sa Northbound Local Train — mga 8 minuto lang. Nasa Car 3, Seat 12 ang upuan mo sa Express. Ingat sa biyahe!"
            },
            choices: [
              {
                correct: true,
                zh: "第一月台往豐原，自強號第三車廂 12 號。非常謝謝您！",
                pinyin: "Dì yī yuètái wǎng Fēngyuán, Zìqiánghào dì sān chēxiāng shí'èr hào. Fēicháng xièxie nín!",
                en: "Platform 1 to Fengyuan, Express Car 3 Seat 12. Thank you very much!",
                id: "Peron 1 ke Fengyuan, Ekspres Gerbong 3 nomor 12. Terima kasih banyak!",
                vi: "Sân ga 1 đi Phong Nguyên, tàu nhanh Toa 3 số 12. Cảm ơn bạn rất nhiều!",
                tl: "Platform 1 papuntang Fengyuan, Express Car 3 Seat 12. Maraming salamat po!",
                feedback: {
                  en: "Ticket bought and EasyCard loaded! Now you know how Tanzi connects to all of Taiwan by rail.",
                  id: "Tiket terbeli dan EasyCard terisi! Sekarang Anda tahu cara bepergian dari Tanzi ke seluruh Taiwan.",
                  vi: "Mua vé và nạp thẻ xong xuôi! Giờ bạn đã biết cách đi tàu từ Tanzi đi khắp Đài Loan.",
                  tl: "May tiket na at may load ang EasyCard! Alam mo na ngayon paano magbiyahe mula Tanzi sa buong Taiwan."
                }
              }
            ]
          }
        ]
      },
      // --- Train Chapter 3 (5 turns) — Lost & Found on Southbound TRA Local Train from Tanzi ---
      {
        id: "train_lost_found",
        characterId: "station_attendant",
        zhTitle: "尋找區間車上的遺失物",
        title: {
          en: "Chapter 3: Lost & Found on the TRA Train",
          id: "Bab 3: Barang Tertinggal di Kereta TRA",
          vi: "Chương 3: Tìm Đồ Quên Trên Tàu TRA",
          tl: "Kabanata 3: Naiwang Gamit sa Tren ng TRA"
        },
        vocabIds: ["v_yishiwu", "v_chexiang", "v_bujian", "v_dianhua"],
        culturalTip: {
          en: "Left something on a TRA train after getting off at Tanzi? Tell the Tanzi Station counter (服務台) the train time, direction (南下 Southbound or 北上 Northbound), and car number — staff immediately radio Taichung Station (台中車站) or Fengyuan Station (豐原站)!",
          id: "Barang tertinggal di kereta TRA saat turun di Tanzi? Laporkan ke loket Stasiun Tanzi (服務台) jam kereta, arah (南下/北上), dan nomor gerbong — petugas langsung menghubungi Stasiun Taichung atau Fengyuan!",
          vi: "Quên đồ trên tàu TRA khi xuống Ga Tanzi? Báo ngay cho quầy Ga Tanzi (服務台) giờ tàu, hướng đi (南下/北上) và số toa — nhân viên sẽ liên hệ ngay Ga Đài Trung hoặc Ga Phong Nguyên!",
          tl: "May naiwan sa tren ng TRA pagbaba sa Tanzi? Sabihin agad sa Tanzi Station counter (服務台) ang oras, direksyon (南下/北上), at bagon — tatawagan nila agad ang Taichung o Fengyuan Station!"
        },
        turns: [
          {
            id: "trn3_t1",
            mood: "helpful",
            npc: {
              zh: "您好，請問需要什麼協助嗎？您看起來很著急。",
              pinyin: "Nínhǎo, qǐngwèn xūyào shénme xiézhù ma? Nín kàn qǐlái hěn zháojí.",
              en: "Hello, how can I assist you? You look quite worried.",
              id: "Halo, ada yang bisa saya bantu? Anda tampak sangat cemas.",
              vi: "Xin chào, tôi có thể giúp gì? Trông bạn có vẻ rất lo lắng.",
              tl: "Magandang araw, ano pong maitutulong ko? Mukhang nag-aalala po kayo."
            },
            choices: [
              {
                correct: true,
                zh: "不好意思，我剛剛在潭子下車時把東西忘在火車上了！請問遺失物要找誰？",
                pinyin: "Bùhǎoyìsi, wǒ gānggāng zài Tánzi xiàchē shí bǎ dōngxi wàng zài huǒchē shàng le! Qǐngwèn yíshīwù yào zhǎo shéi?",
                en: "Excuse me, I forgot something on the train when I got off at Tanzi! Who do I ask about Lost & Found?",
                id: "Permisi, tadi saya lupa membawa barang saat turun di Tanzi! Harus lapor ke siapa untuk barang hilang?",
                vi: "Xin lỗi, lúc nãy xuống Ga Tanzi tôi để quên đồ trên tàu! Xin hỏi đồ thất lạc thì liên hệ ai ạ?",
                tl: "Pasensya na po, nakalimutan ko ang gamit ko sa tren pagbaba sa Tanzi! Kanino po lalapit para sa Lost & Found?",
                feedback: {
                  en: "Clear and calm! Saying 把東西忘在火車上了 (left something on the train) gets immediate help.",
                  id: "Jelas dan tenang! Mengatakan 把東西忘在火車上了 langsung ditangani petugas.",
                  vi: "Rất rõ ràng! Nói 把東西忘在火車上了 (để quên đồ trên tàu) sẽ được hỗ trợ ngay.",
                  tl: "Malinaw! Agad kang tutulungan kapag sinabi mong 把東西忘在火車上了."
                }
              },
              {
                correct: false,
                zh: "我想掛號看頭痛。",
                pinyin: "Wǒ xiǎng guàhào kàn tóutòng.",
                en: "I want to register for a headache.",
                id: "Saya mau daftar periksa sakit kepala.",
                vi: "Tôi muốn đăng ký khám đau đầu.",
                tl: "Magpaparehistro po ako para sa sakit ng ulo.",
                feedback: {
                  en: "Tell Attendant Chen you forgot something on the train and ask about Lost & Found (遺失物)!",
                  id: "Beri tahu Petugas Chen barang Anda tertinggal di kereta dan tanya layanan barang hilang!",
                  vi: "Hãy báo bạn để quên đồ trên tàu và hỏi về đồ thất lạc (遺失物)!",
                  tl: "Sabihin kay Staff Chen na nakalimutan mo ang gamit mo sa tren at itanong ang Lost & Found!"
                }
              }
            ]
          },
          {
            id: "trn3_t2",
            mood: "thinking",
            npc: {
              zh: "別急，我可以馬上幫您聯絡！請問您剛才搭的是南下還是北上的區間車？大概在第幾車廂？",
              pinyin: "Bié jí, wǒ kěyǐ mǎshàng bāng nín liánluò! Qǐngwèn nín gāngcái dā de shì nánxià háishì běishàng de qūjiānchē? Dàgài zài dì jǐ chēxiāng?",
              en: "Don't rush, I can radio ahead right away! Were you on a Southbound or Northbound local train, and roughly which car?",
              id: "Jangan panik, saya langsung hubungi stasiun depan! Tadi naik kereta lokal arah Selatan atau Utara, dan kira-kira gerbong berapa?",
              vi: "Đừng vội, tôi liên hệ ngay giúp bạn! Lúc nãy bạn đi tàu thường hướng Nam hay hướng Bắc, và ở khoảng toa số mấy?",
              tl: "Huwag mag-alala, tatawagan ko agad! Southbound o Northbound local train po ba ang sinakyan ninyo, at anong bagon?"
            },
            choices: [
              {
                correct: true,
                zh: "大概十分鐘前到潭子的南下區間車，我在第三車廂的座位旁邊。",
                pinyin: "Dàgài shí fēnzhōng qián dào Tánzi de nánxià qūjiānchē, wǒ zài dì sān chēxiāng de zuòwèi pángbiān.",
                en: "The Southbound local train that arrived at Tanzi about 10 minutes ago — I was by the seats in Car 3.",
                id: "Kereta lokal arah Selatan yang tiba di Tanzi sekitar 10 menit lalu — saya duduk di gerbong 3.",
                vi: "Chuyến tàu thường hướng Nam đến Tanzi khoảng 10 phút trước — tôi ở gần ghế ngồi toa số 3.",
                tl: "Ang Southbound local train na dumating sa Tanzi mga 10 minuto na ang nakalipas — nasa tabi ako ng upuan sa Car 3.",
                feedback: {
                  en: "Super helpful details! Direction (南下) + arrival time + car number lets staff locate the train in seconds.",
                  id: "Detail sangat membantu! Arah (南下) + waktu + nomor gerbong memudahkan petugas melacak kereta.",
                  vi: "Thông tin cực hữu ích! Hướng đi (南下) + giờ + số toa giúp nhân viên xác định đúng đoàn tàu ngay.",
                  tl: "Napakalaking tulong! Direksyon (南下) + oras + numero ng bagon ang pinakamabilis na paraan para mahanap ito."
                }
              }
            ]
          },
          {
            id: "trn3_t3",
            mood: "thinking",
            npc: {
              zh: "好的，請問您忘記的是什麼物品？有什麼顏色或特徵嗎？",
              pinyin: "Hǎo de, qǐngwèn nín wàngjì de shì shénme wùpǐn? Yǒu shénme yánsè huò tèzhēng ma?",
              en: "Got it — what item did you forget? Does it have a particular color or feature?",
              id: "Baik, barang apa yang tertinggal? Warna atau ciri khasnya apa?",
              vi: "Được rồi, món đồ bạn quên là gì? Có màu sắc hay đặc điểm gì không?",
              tl: "Sige po, ano pong gamit ang naiwan ninyo? Anong kulay o palatandaan nito?"
            },
            choices: [
              {
                correct: true,
                zh: "是一個米白色的帆布袋，裡面有一把藍色雨傘和一本中文課本。",
                pinyin: "Shì yí ge mǐbáisè de fānbùdài, lǐmiàn yǒu yì bǎ lánsè yǔsǎn hé yì běn Zhōngwén kèběn.",
                en: "It's a cream-colored tote bag with a blue umbrella and a Chinese textbook inside.",
                id: "Tas kanvas warna krem, di dalamnya ada payung biru dan buku pelajaran bahasa Mandarin.",
                vi: "Là một chiếc túi vải màu trắng kem, bên trong có một chiếc ô xanh và một cuốn sách tiếng Trung.",
                tl: "Cream na tote bag po na may asul na payong at aklat ng Chinese sa loob.",
                feedback: {
                  en: "Awesome description! Listing what's inside proves the bag is truly yours.",
                  id: "Deskripsi luar biasa! Menyebutkan isi tas membuktikan barang itu benar milik Anda.",
                  vi: "Mô tả rất chi tiết! Kể đúng đồ bên trong giúp chứng minh túi là của bạn.",
                  tl: "Magandang paglalarawan! Siguradong mapapatunayang sa iyo ang bag."
                }
              },
              {
                correct: false,
                zh: "無糖少冰，謝謝。",
                pinyin: "Wútáng shǎobīng, xièxie.",
                en: "No sugar, less ice, thanks.",
                id: "Tanpa gula, sedikit es, terima kasih.",
                vi: "Không đường ít đá, cảm ơn.",
                tl: "Walang asukal, kaunting yelo, salamat.",
                feedback: {
                  en: "Describe your lost tote bag, blue umbrella, and Chinese textbook!",
                  id: "Jelaskan tas kanvas, payung biru, dan buku bahasa Mandarin yang tertinggal!",
                  vi: "Hãy mô tả chiếc túi vải, chiếc ô xanh và sách tiếng Trung bị quên nhé!",
                  tl: "Ilarawan ang naiwang tote bag, asul na payong, at aklat ng Chinese!"
                }
              }
            ]
          },
          {
            id: "trn3_t4",
            mood: "happy",
            npc: {
              zh: "太幸運了！剛剛列車長把一個米白色帆布袋交給台中車站了，裡面確實有藍色雨傘和中文課本！",
              pinyin: "Tài xìngyùn le! Gānggāng lièchēzhǎng bǎ yí ge mǐbáisè fānbùdài jiāogěi Táizhōng Chēzhàn le, lǐmiàn quèshí yǒu lánsè yǔsǎn hé Zhōngwén kèběn!",
              en: "How lucky! The train conductor just handed a cream tote bag to Taichung Station — it indeed has a blue umbrella and Chinese textbook inside!",
              id: "Beruntung sekali! Kondektur baru saja menyerahkan tas kanvas krem ke Stasiun Taichung — isinya benar payung biru dan buku Mandarin!",
              vi: "May mắn quá! Trưởng tàu vừa giao chiếc túi vải màu kem cho Ga Đài Trung — bên trong đúng là có ô xanh và sách tiếng Trung!",
              tl: "Ang suwerte! Ibinigay na ng konduktor ng tren ang cream tote bag sa Taichung Station — may asul na payong at aklat nga sa loob!"
            },
            choices: [
              {
                correct: true,
                zh: "真的嗎？太棒了！請問我現在搭車去台中車站領取需要帶證件嗎？",
                pinyin: "Zhēn de ma? Tài bàng le! Qǐngwèn wǒ xiànzài dāchē qù Táizhōng Chēzhàn lǐngqǔ xūyào dài zhèngjiàn ma?",
                en: "Really? That's wonderful! Do I need to bring ID when I ride down to Taichung Station to pick it up?",
                id: "Benarkah? Hebat sekali! Apakah saya perlu membawa kartu identitas saat naik kereta ke Stasiun Taichung untuk mengambilnya?",
                vi: "Thật sao? Tuyệt quá! Bây giờ tôi đi tàu xuống Ga Đài Trung nhận lại có cần mang giấy tờ không ạ?",
                tl: "Talaga po? Ang saya! Kailangan ko po bang magdala ng ID kapag pumunta ako sa Taichung Station para kunin ito?",
                feedback: {
                  en: "Smart question! Yes — always bring your ARC or passport when claiming lost items.",
                  id: "Pertanyaan pintar! Selalu bawa ARC atau paspor saat mengambil barang hilang.",
                  vi: "Câu hỏi rất tinh tế! Luôn mang theo thẻ cư trú hoặc hộ chiếu khi nhận lại đồ thất lạc nhé.",
                  tl: "Matalinong tanong! Laging magdala ng ARC o pasaporte kapag kukuha ng naiwang gamit."
                }
              }
            ]
          },
          {
            id: "trn3_t5",
            mood: "happy",
            npc: {
              zh: "是的，帶著您的居留證或護照，搭南下區間車去台中車站服務台簽名就可以領回囉！我已經通知他們您馬上過去。",
              pinyin: "Shì de, dàizhe nín de jūliúzhèng huò hùzhào, dā nánxià qūjiānchē qù Táizhōng Chēzhàn fúwùtái qiānmíng jiù kěyǐ lǐnghuí luo! Wǒ yǐjīng tōngzhī tāmen nín mǎshàng guòqù.",
              en: "Yes — just bring your ARC or passport, take a Southbound local train to Taichung Station's counter, and sign to pick it up! I've already let them know you're on your way.",
              id: "Ya, bawa ARC atau paspor, naik kereta lokal arah Selatan ke konter Stasiun Taichung lalu tanda tangan untuk mengambilnya! Saya sudah kabari mereka.",
              vi: "Đúng vậy, mang thẻ cư trú hoặc hộ chiếu, đi tàu thường hướng Nam tới quầy Ga Đài Trung ký tên là nhận lại được ngay! Tôi đã báo họ bạn sắp sang.",
              tl: "Opo, dalhin lang ang ARC o pasaporte, sumakay ng Southbound local train papuntang Taichung Station counter at pumirma para makuha! Nasabihan ko na silang papunta ka."
            },
            choices: [
              {
                correct: true,
                zh: "真的非常謝謝您的幫忙，辛苦了！",
                pinyin: "Zhēn de fēicháng xièxie nín de bāngmáng, xīnkǔ le!",
                en: "Thank you so very much for your help — I really appreciate it!",
                id: "Terima kasih banyak sekali atas bantuannya!",
                vi: "Cảm ơn bạn rất nhiều vì đã giúp đỡ, bạn vất vả rồi!",
                tl: "Maraming-maraming salamat po sa tulong ninyo!",
                feedback: {
                  en: "All 3 Tanzi Train Station chapters complete! You can navigate Tanzi, Taichung MRT, and Taiwan Railways with confidence.",
                  id: "Semua 3 bab Stasiun Kereta Tanzi selesai! Anda siap naik kereta TRA dan MRT Taichung dengan percaya diri.",
                  vi: "Hoàn thành cả 3 chương Ga Tàu Tanzi! Bạn đã tự tin đi tàu TRA và MRT Đài Trung.",
                  tl: "Tapos na lahat ng 3 kabanata sa Istasyon ng Tren sa Tanzi!"
                }
              }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // GAME 3: CLINIC & HEALTHCARE (診所・醫院)
  // =========================================================================
  {
    id: "healthcare",
    gamePage: "games/healthcare.html",
    zh: "診所・醫院",
    pinyin: "Zhěnsuǒ・Yīyuàn",
    characterId: "nurse",
    bgFile: "assets/backgrounds/healthcare.jpg",
    themeColor: "#266459",
    intro: {
      kicker: {
        en: "Tanzi, Taichung · Community Clinic",
        id: "Tanzi, Taichung · Klinik Masyarakat",
        vi: "Tanzi, Đài Trung · Phòng Khám Cộng Đồng",
        tl: "Tanzi, Taichung · Lokal na Klinika"
      },
      welcomeZh: "歡迎來到潭子社區診所。",
      welcomePinyin: "Huānyíng láidào Tánzi Shèqū Zhěnsuǒ.",
      welcome: {
        en: "Welcome to the Tanzi Community Clinic.",
        id: "Selamat datang di Klinik Masyarakat Tanzi.",
        vi: "Chào mừng đến Phòng Khám Cộng Đồng Tanzi.",
        tl: "Maligayang pagdating sa Lokal na Klinika sa Tanzi."
      },
      atmosphere: {
        en: "Keep your NHI card handy — Nurse Wang and Dr. Wu will take care of you.",
        id: "Siapkan kartu NHI Anda — Perawat Wang dan Dokter Wu siap merawat Anda.",
        vi: "Chuẩn bị sẵn thẻ bảo hiểm y tế — y tá Vương và bác sĩ Ngô sẽ chăm sóc bạn chu đáo.",
        tl: "Ihanda ang NHI card — aalagaan ka nina Nars Wang at Dr. Wu."
      }
    },
    pocketItems: [
      {
        id: "item_med_nhi",
        vocabId: "v_jianbaoka",
        zh: "健保卡",
        pinyin: "jiànbǎokǎ",
        label: { en: "NHI Card", id: "Kartu NHI", vi: "Thẻ NHI", tl: "NHI Card" },
        note: {
          en: "Hand this card to the nurse at registration (掛號) so your visit is covered by Taiwan NHI.",
          id: "Berikan kartu ini ke perawat saat mendaftar (掛號) agar biaya ditanggung asuransi NHI.",
          vi: "Đưa thẻ này cho y tá khi đăng ký khám (掛號) để được bảo hiểm y tế chi trả.",
          tl: "Ibigay ito sa nars sa pagpaparehistro (掛號) para sakop ng Taiwan NHI."
        }
      },
      {
        id: "item_med_arc",
        vocabId: "v_juliuzheng",
        zh: "居留證",
        pinyin: "jūliúzhèng",
        label: { en: "ARC Card", id: "Kartu ARC", vi: "Thẻ cư trú ARC", tl: "ARC Card" },
        note: {
          en: "Bring your ARC on your first visit to a new clinic to fill out patient registration.",
          id: "Bawa ARC pada kunjungan pertama ke klinik baru untuk pendataan pasien.",
          vi: "Mang theo thẻ cư trú trong lần khám đầu tiên tại phòng khám mới.",
          tl: "Dalhin ang ARC sa unang pagbisita sa bagong klinika."
        }
      },
      {
        id: "item_med_bag",
        vocabId: "v_lingyao",
        zh: "藥袋",
        pinyin: "yàodài",
        label: { en: "Medicine Bag", id: "Kantong Obat", vi: "Túi thuốc", tl: "Supot ng Gamot" },
        note: {
          en: "Printed with dosage times like 飯後吃 (after meals) and your doctor's follow-up instructions.",
          id: "Tercetak aturan minum seperti 飯後吃 (setelah makan) dan petunjuk kontrol dokter.",
          vi: "In rõ cách uống như 飯後吃 (sau bữa ăn) và hướng dẫn tái khám của bác sĩ.",
          tl: "Nakasulat dito ang oras ng pag-inom tulad ng 飯後吃 (pagkatapos kumain)."
        }
      }
    ],
    name: {
      en: "Clinic & Healthcare",
      id: "Klinik & Kesehatan",
      vi: "Phòng Khám & Y Tế",
      tl: "Klinika at Kalusugan"
    },
    description: {
      en: "Register with your NHI card, talk to the doctor about your symptoms, ask for a medical note, and understand medicine dosage.",
      id: "Daftar dengan kartu NHI, jelaskan gejala ke dokter, minta surat keterangan sakit, dan pahami aturan minum obat.",
      vi: "Đăng ký khám bằng thẻ NHI, trao đổi triệu chứng với bác sĩ, xin giấy khám bệnh và hiểu cách dùng thuốc.",
      tl: "Magparehistro gamit ang NHI card, makipag-usap sa doktor tungkol sa sintomas, humingi ng medical certificate, at unawain ang gamot."
    },
    hotspots: [
      {
        id: "hs_med_num",
        x: 19,
        y: 22,
        vocabId: "v_guahao",
        labelZh: "目前叫號 028",
        pinyin: "mùqián jiàohào 028",
        tip: {
          en: "Queue display — watch for your registration number (號碼) to know when it's your turn.",
          id: "Layar antrean — perhatikan nomor antrean Anda (號碼) untuk giliran masuk ruang dokter.",
          vi: "Bảng gọi số — theo dõi số thứ tự (號碼) của bạn để biết khi nào tới lượt vào khám.",
          tl: "Queue display — abangan ang iyong numero (號碼) para malaman kung ikaw na ang susunod."
        }
      },
      {
        id: "hs_med_nhi",
        x: 11,
        y: 48,
        vocabId: "v_jianbaoka",
        labelZh: "請出示健保卡",
        pinyin: "qǐng chūshì jiànbǎokǎ",
        tip: {
          en: "Always hand over your NHI Card (健保卡) when registering so clinic visits stay affordable.",
          id: "Selalu tunjukkan Kartu NHI (健保卡) saat mendaftar agar biaya periksa terjangkau.",
          vi: "Luôn xuất trình thẻ bảo hiểm y tế (健保卡) khi đăng ký để chi phí khám rất rẻ.",
          tl: "Laging ipakita ang NHI Card (健保卡) kapag nagpaparehistro para mura lang ang bayad."
        }
      },
      {
        id: "hs_med_shelf",
        x: 74,
        y: 42,
        vocabId: "v_lingyao",
        labelZh: "藥局領藥",
        pinyin: "yàojú lǐngyào",
        tip: {
          en: "Taiwan clinics pack your medicine into individual meal-time packets with clear labels!",
          id: "Klinik Taiwan mengemas obat per dosis waktu makan dengan label yang jelas!",
          vi: "Phòng khám Đài Loan chia sẵn thuốc thành từng gói theo bữa ăn với nhãn rõ ràng!",
          tl: "Naka-pack na bawat kain ang gamot sa mga klinika sa Taiwan na may malinaw na label!"
        }
      },
      {
        id: "hs_med_sign",
        x: 93,
        y: 36,
        vocabId: "v_fashao",
        labelZh: "潭子社區診所",
        pinyin: "Tánzi shèqū zhěnsuǒ",
        tip: {
          en: "Walk-in clinics in Tanzi treat colds and fevers quickly; for emergencies or specialists, Taichung Tzu Chi Hospital (台中慈濟醫院) is right in Tanzi.",
          id: "Klinik di Tanzi menangani flu dan demam dengan cepat; untuk gawat darurat atau spesialis, RS Taichung Tzu Chi (台中慈濟醫院) berada di Tanzi.",
          vi: "Phòng khám địa phương tại Tanzi khám cảm sốt rất nhanh; nếu cần cấp cứu hay chuyên khoa, Bệnh viện Từ Tế Đài Trung (台中慈濟醫院) nằm ngay tại Tanzi.",
          tl: "Mabilis gumamot ng sipon at lagnat ang lokal na klinika sa Tanzi; para sa emergency o espesyalista, nasa Tanzi mismo ang Taichung Tzu Chi Hospital (台中慈濟醫院)."
        }
      }
    ],
    episodes: [
      // --- Healthcare Chapter 1 (6 turns) ---
      {
        id: "clinic_registration",
        characterId: "nurse",
        zhTitle: "診所掛號與說明症狀",
        title: {
          en: "Chapter 1: Clinic Registration & Symptoms",
          id: "Bab 1: Pendaftaran Klinik & Gejala",
          vi: "Chương 1: Đăng Ký Khám & Triệu Chứng",
          tl: "Kabanata 1: Pagpaparehistro at Sintomas"
        },
        vocabIds: ["v_guahao", "v_jianbaoka", "v_fashao", "v_kesou", "v_toutong", "v_houlongtong"],
        culturalTip: {
          en: "For colds, fevers, or stomachaches, neighborhood clinics (診所) are fast and affordable (usually NT$150–250 with your 健保卡 NHI card) — no appointment needed!",
          id: "Untuk flu, demam, atau sakit perut, klinik lokal (診所) cepat dan terjangkau (150–250 NT dengan 健保卡) tanpa perlu janji!",
          vi: "Với cảm, sốt hay đau bụng, phòng khám địa phương (診所) rất nhanh và rẻ (150–250 tệ với thẻ 健保卡) không cần đặt lịch!",
          tl: "Para sa sipon, lagnat, o sakit ng tiyan, mabilis at mura ang lokal na klinika (NT$150–250 gamit ang 健保卡) kahit walk-in!"
        },
        turns: [
          {
            id: "med1_t1",
            mood: "helpful",
            npc: {
              zh: "您好，歡迎來到安心診所。請問今天要掛號看診嗎？",
              pinyin: "Nínhǎo, huānyíng láidào Ānxīn Zhěnsuǒ. Qǐngwèn jīntiān yào guàhào kànzhěn ma?",
              en: "Hello, welcome to Anxin Clinic. Would you like to register to see the doctor today?",
              id: "Halo, selamat datang di Klinik Anxin. Mau daftar periksa dokter hari ini?",
              vi: "Xin chào, chào mừng đến Phòng khám An Tâm. Hôm nay bạn muốn đăng ký khám bệnh không?",
              tl: "Magandang araw, tuloy po sa Anxin Clinic. Magpaparehistro po ba kayo sa doktor ngayon?"
            },
            choices: [
              {
                correct: true,
                zh: "對，我要掛號看感冒，這是我的健保卡。",
                pinyin: "Duì, wǒ yào guàhào kàn gǎnmào, zhè shì wǒ de jiànbǎokǎ.",
                en: "Yes, I'd like to register for a cold checkup — here is my NHI card.",
                id: "Ya, saya mau daftar periksa flu, ini kartu NHI saya.",
                vi: "Vâng, tôi muốn đăng ký khám cảm cúm, đây là thẻ bảo hiểm y tế (NHI) của tôi.",
                tl: "Opo, magpaparehistro ako para sa sipon — ito po ang NHI card ko.",
                feedback: {
                  en: "Perfect! Handing over your 健保卡 right away speeds up registration.",
                  id: "Sempurna! Menyerahkan kartu 健保卡 langsung mempercepat pendaftaran.",
                  vi: "Hoàn hảo! Đưa thẻ 健保卡 ngay giúp thủ tục đăng ký rất nhanh.",
                  tl: "Perpekto! Mas mabilis ang pagpaparehistro kapag handa agad ang 健保卡."
                }
              },
              {
                correct: false,
                zh: "我要買一張去台中的車票。",
                pinyin: "Wǒ yào mǎi yì zhāng qù Táizhōng de chēpiào.",
                en: "I want to buy a train ticket to Taichung.",
                id: "Saya mau beli tiket kereta ke Taichung.",
                vi: "Tôi muốn mua vé tàu đi Đài Trung.",
                tl: "Bibili po ako ng tiket ng tren papuntang Taichung.",
                feedback: {
                  en: "You're at the clinic! Tell Nurse Wang you'd like to register (掛號) and hand over your NHI card.",
                  id: "Anda di klinik! Katakan pada Perawat Wang Anda mau daftar periksa (掛號) dan berikan kartu NHI.",
                  vi: "Bạn đang ở phòng khám! Hãy nói muốn đăng ký khám (掛號) và đưa thẻ bảo hiểm.",
                  tl: "Nasa klinika ka! Sabihin kay Nars Wang na magpaparehistro ka (掛號) at ibigay ang NHI card."
                }
              }
            ]
          },
          {
            id: "med1_t2",
            mood: "thinking",
            npc: {
              zh: "好的，是第一次來我們診所嗎？請問您今天哪裡不舒服？",
              pinyin: "Hǎo de, shì dì yī cì lái wǒmen zhěnsuǒ ma? Qǐngwèn nín jīntiān nǎlǐ bù shūfu?",
              en: "Okay, is this your first visit to our clinic? Where are you feeling unwell today?",
              id: "Baik, apakah ini kunjungan pertama Anda di sini? Bagian mana yang terasa tidak enak badan?",
              vi: "Vâng, đây là lần đầu bạn đến phòng khám phải không? Hôm nay bạn thấy khó chịu ở đâu?",
              tl: "Sige po, unang beses niyo po ba rito? Ano po ang nararamdaman ninyo ngayon?"
            },
            choices: [
              {
                correct: true,
                zh: "是第一次來。我發燒、咳嗽，而且喉嚨痛和頭痛。",
                pinyin: "Shì dì yī cì lái. Wǒ fāshāo, késòu, érqiě hóulóng tòng hé tóutòng.",
                en: "Yes, it's my first time. I have a fever, a cough, a sore throat, and a headache.",
                id: "Ya, pertama kali. Saya demam, batuk, juga sakit tenggorokan dan sakit kepala.",
                vi: "Vâng, lần đầu tiên ạ. Tôi bị sốt, ho, lại còn đau họng và đau đầu.",
                tl: "Opo, unang beses ko. May lagnat ako, ubo, masakit ang lalamunan at masakit ang ulo.",
                feedback: {
                  en: "Super clear! Listing 發燒, 咳嗽, 喉嚨痛, and 頭痛 gives the clinic exact triage info.",
                  id: "Sangat jelas! Menyebutkan demam, batuk, sakit tenggorokan, dan sakit kepala sangat membantu perawat.",
                  vi: "Rất rõ ràng! Nêu đủ sốt, ho, đau họng, đau đầu giúp y tá ghi chú chính xác.",
                  tl: "Napakalinaw! Makakatulong agad sa nars ang malinaw na listahan ng sintomas."
                }
              },
              {
                correct: false,
                zh: "請往前直走右轉。",
                pinyin: "Qǐng wǎng qián zhízǒu yòuzhuǎn.",
                en: "Please go straight ahead and turn right.",
                id: "Silakan jalan lurus lalu belok kanan.",
                vi: "Vui lòng đi thẳng rồi rẽ phải.",
                tl: "Dumiretso at kumanan po.",
                feedback: {
                  en: "Tell Nurse Wang your symptoms (發燒 fever, 咳嗽 cough, 喉嚨痛 sore throat, 頭痛 headache)!",
                  id: "Jelaskan gejala Anda (demam, batuk, sakit tenggorokan, sakit kepala)!",
                  vi: "Hãy mô tả triệu chứng của bạn cho y tá nhé!",
                  tl: "Sabihin kay Nars Wang ang iyong mga sintomas!"
                }
              }
            ]
          },
          {
            id: "med1_t3",
            mood: "thinking",
            npc: {
              zh: "辛苦了！請問這樣的症狀大概持續幾天了？我先幫您量一下體溫。",
              pinyin: "Xīnkǔ le! Qǐngwèn zhèyàng de zhèngzhuàng dàgài chíxù jǐ tiān le? Wǒ xiān bāng nín liáng yíxià tǐwēn.",
              en: "That sounds rough! Roughly how many days have these symptoms lasted? Let me take your temperature first.",
              id: "Pasti tidak nyaman ya! Gejala ini sudah berlangsung berapa hari? Saya ukur suhu badan dulu ya.",
              vi: "Khổ thân bạn! Triệu chứng này kéo dài khoảng mấy ngày rồi? Để tôi đo nhiệt độ giúp bạn trước nhé.",
              tl: "Ang hirap naman niyan! Ilang araw na po ito? Kukunin ko po muna ang temperatura ninyo."
            },
            choices: [
              {
                correct: true,
                zh: "從昨天晚上開始的，已經快兩天了。",
                pinyin: "Cóng zuótiān wǎnshàng kāishǐ de, yǐjīng kuài liǎng tiān le.",
                en: "It started last night — almost two days now.",
                id: "Mulai sejak tadi malam, sudah hampir dua hari.",
                vi: "Bắt đầu từ tối hôm qua, gần hai ngày rồi ạ.",
                tl: "Nagsimula po kagabi, halos dalawang araw na.",
                feedback: {
                  en: "Great! Sharing when symptoms began helps the doctor choose the right treatment.",
                  id: "Bagus! Menyebutkan kapan gejala mulai membantu dokter memilih pengobatan tepat.",
                  vi: "Rất tốt! Cho biết thời điểm phát bệnh giúp bác sĩ chẩn đoán chính xác.",
                  tl: "Magaling! Malaking tulong sa doktor kung kailan nagsimula ang sakit."
                }
              }
            ]
          },
          {
            id: "med1_t4",
            mood: "helpful",
            npc: {
              zh: "體溫是 38.2 度，有一點發燒喔。請問您對任何藥物有過敏嗎？",
              pinyin: "Tǐwēn shì sānshíbā diǎn èr dù, yǒu yìdiǎn fāshāo o. Qǐngwèn nín duì rènhé yàowù yǒu guòmǐn ma?",
              en: "Your temperature is 38.2°C — you do have a slight fever. Do you have any drug allergies?",
              id: "Suhu tubuh 38,2 derajat, sedikit demam ya. Apakah Anda punya alergi obat?",
              vi: "Nhiệt độ là 38,2 độ, hơi sốt rồi. Bạn có bị dị ứng với loại thuốc nào không?",
              tl: "38.2°C po ang temperatura ninyo — may kaunting lagnat. May allergy po ba kayo sa gamot?"
            },
            choices: [
              {
                correct: true,
                zh: "沒有，我對藥物沒有過敏。",
                pinyin: "Méiyǒu, wǒ duì yàowù méiyǒu guòmǐn.",
                en: "No, I don't have any drug allergies.",
                id: "Tidak ada, saya tidak punya alergi obat.",
                vi: "Không có, tôi không bị dị ứng thuốc.",
                tl: "Wala po, wala akong allergy sa gamot.",
                feedback: {
                  en: "Very important safety check! (If you have an allergy, always write the drug name down to show the nurse.)",
                  id: "Pemeriksaan keamanan yang sangat penting!",
                  vi: "Kiểm tra an toàn rất quan trọng!",
                  tl: "Napakahalagang tanong para sa kaligtasan!"
                }
              },
              {
                correct: false,
                zh: "請幫我加值五百塊。",
                pinyin: "Qǐng bāng wǒ jiāzhí wǔbǎi kuài.",
                en: "Please top up NT$500 for me.",
                id: "Tolong isi saldo 500 NT.",
                vi: "Vui lòng nạp 500 tệ giúp tôi.",
                tl: "Magpapa-load po ako ng 500 NT.",
                feedback: {
                  en: "Nurse Wang asked about drug allergies (過敏) — answer whether you are allergic to any medicine!",
                  id: "Perawat Wang menanyakan alergi obat (過敏) — jawab apakah Anda punya alergi obat!",
                  vi: "Y tá đang hỏi về dị ứng thuốc (過敏) — hãy trả lời câu hỏi đó nhé!",
                  tl: "Tinanong ni Nars Wang kung may allergy (過敏) ka sa gamot!"
                }
              }
            ]
          },
          {
            id: "med1_t5",
            mood: "helpful",
            npc: {
              zh: "好的，掛號費是兩百塊。您的看診號碼是二十八號，目前看到二十五號，請在旁邊稍等喔！",
              pinyin: "Hǎo de, guàhàofèi shì liǎngbǎi kuài. Nín de kànzhěn hàomǎ shì èrshíbā hào, mùqián kàndào èrshíwǔ hào, qǐng zài pángbiān shāoděng o!",
              en: "Alright, the registration fee is NT$200. Your number is 28 — we're currently on 25, so please wait on the side!",
              id: "Baik, biaya pendaftaran 200 NT. Nomor Anda 28, saat ini nomor 25, silakan tunggu sebentar ya!",
              vi: "Được rồi, phí đăng ký 200 tệ. Số của bạn là 28, hiện đang khám số 25, vui lòng ngồi đợi một chút nhé!",
              tl: "Sige po, NT$200 ang registration fee. Numero 28 po kayo, nasa 25 na ngayon, maghintay lang po sandali!"
            },
            choices: [
              {
                correct: true,
                zh: "好的，這是兩百塊，謝謝護理師！",
                pinyin: "Hǎo de, zhè shì liǎngbǎi kuài, xièxie hùlǐshī!",
                en: "Okay, here is NT$200 — thank you, Nurse!",
                id: "Baik, ini 200 NT, terima kasih perawat!",
                vi: "Vâng, đây là 200 tệ, cảm ơn y tá!",
                tl: "Sige po, ito ang NT$200 — salamat po Nars!",
                feedback: {
                  en: "Awesome! Calling nurses 護理師 (hùlǐshī) is the respectful modern title in Taiwan.",
                  id: "Bagus! Memanggil perawat 護理師 adalah sapaan sopan modern di Taiwan.",
                  vi: "Rất lịch sự! Gọi y tá là 護理師 rất được yêu mến ở Đài Loan.",
                  tl: "Magalang! 護理師 ang tamang tawag sa mga nars sa Taiwan."
                }
              }
            ]
          }
        ]
      },
      // --- Healthcare Chapter 2 (5 turns) ---
      {
        id: "clinic_doctor_visit",
        characterId: "doctor",
        zhTitle: "進診間看醫師與診斷證明",
        title: {
          en: "Chapter 2: Seeing the Doctor & Medical Certificate",
          id: "Bab 2: Periksa ke Dokter & Surat Keterangan Sakit",
          vi: "Chương 2: Gặp Bác Sĩ & Xin Giấy Khám Bệnh",
          tl: "Kabanata 2: Pakikipag-usap sa Doktor at Medical Certificate"
        },
        vocabIds: ["v_fashao", "v_kesou", "v_houlongtong", "v_zhenduan"],
        culturalTip: {
          en: "If you need sick leave from work or school in Taiwan, ask the doctor for a 診斷證明書 (medical certificate) or 收據 (official clinic receipt) before leaving the exam room.",
          id: "Jika perlu izin sakit untuk kerja atau sekolah di Taiwan, minta 診斷證明書 (surat keterangan sakit) atau 收據 (kuitansi resmi) sebelum keluar ruangan dokter.",
          vi: "Nếu cần xin nghỉ ốm ở công ty hoặc trường học, hãy hỏi bác sĩ cấp 診斷證明書 (giấy chứng nhận khám bệnh) trước khi rời phòng khám.",
          tl: "Kung kailangan ng sick leave sa trabaho o eskuwela, humingi ng 診斷證明書 (medical certificate) bago lumabas ng kwarto ng doktor."
        },
        turns: [
          {
            id: "med2a_t1",
            mood: "helpful",
            npc: {
              zh: "二十八號請進！我是吳醫師。剛剛護理師說您發燒跟喉嚨痛，還有沒有其他不舒服的地方？",
              pinyin: "Èrshíbā hào qǐng jìn! Wǒ shì Wú yīshī. Gānggāng hùlǐshī shuō nín fāshāo gēn hóulóng tòng, hái yǒu méiyǒu qítā bù shūfu de dìfāng?",
              en: "Number 28, please come in! I'm Dr. Wu. The nurse mentioned fever and a sore throat — any other discomfort?",
              id: "Nomor 28 silakan masuk! Saya Dokter Wu. Perawat bilang Anda demam dan sakit tenggorokan, ada keluhan lain?",
              vi: "Số 28 mời vào! Tôi là bác sĩ Ngô. Y tá nói bạn bị sốt và đau họng, còn khó chịu chỗ nào nữa không?",
              tl: "Numero 28, tuloy po! Ako si Dr. Wu. Sabi ng nars may lagnat at masakit ang lalamunan mo — may iba pa po bang masakit?"
            },
            choices: [
              {
                correct: true,
                zh: "醫師您好，我全身有點痠痛，晚上也因為咳嗽睡不好。",
                pinyin: "Yīshī nínhǎo, wǒ quánshēn yǒudiǎn suāntòng, wǎnshàng yě yīnwèi késòu shuì bù hǎo.",
                en: "Hello Doctor, my whole body aches a bit, and I can't sleep well at night because of coughing.",
                id: "Halo Dokter, seluruh badan agak pegal, dan malam susah tidur karena batuk.",
                vi: "Chào bác sĩ, toàn thân tôi hơi đau nhức, buổi tối cũng vì ho nên khó ngủ.",
                tl: "Magandang araw po Dok, medyo masakit ang buong katawan ko at hindi makatulog sa gabi dahil sa ubo.",
                feedback: {
                  en: "Very clear! 全身痠痛 (body aches) and 睡不好 (sleeping poorly) help the doctor tailor your prescription.",
                  id: "Sangat jelas! Menyebutkan badan pegal dan susah tidur membantu dokter menyesuaikan resep.",
                  vi: "Rất rõ! Nêu đau nhức toàn thân và khó ngủ giúp bác sĩ kê đơn phù hợp.",
                  tl: "Malinaw! Makakatulong sa doktor na ibigay ang tamang gamot."
                }
              },
              {
                correct: false,
                zh: "我要取貨，末三碼是 528。",
                pinyin: "Wǒ yào qǔhuò, mò sānmǎ shì 528.",
                en: "I'm picking up a parcel, last 3 digits 528.",
                id: "Saya mau ambil paket, 3 digit terakhir 528.",
                vi: "Tôi muốn lấy hàng, 3 số cuối 528.",
                tl: "Kukuha ako ng parcel, huling 3 numero ay 528.",
                feedback: {
                  en: "You're with Dr. Wu! Describe your body aches and trouble sleeping.",
                  id: "Anda sedang bersama Dokter Wu! Jelaskan keluhan badan pegal dan susah tidur.",
                  vi: "Bạn đang khám với bác sĩ Ngô! Hãy mô tả triệu chứng của bạn nhé.",
                  tl: "Kausap mo si Dr. Wu! Ilarawan ang nararamdaman mong sakit sa katawan at hirap sa pagtulog."
                }
              }
            ]
          },
          {
            id: "med2a_t2",
            mood: "thinking",
            npc: {
              zh: "請張開嘴巴說「啊」，我幫您檢查喉嚨。嗯，喉嚨有點紅腫。請問胃口好嗎？有沒有拉肚子？",
              pinyin: "Qǐng zhāngkāi zuǐbā shuō 'ā', wǒ bāng nín jiǎnchá hóulóng. Ńg, hóulóng yǒudiǎn hóngzhǒng. Qǐngwèn wèikǒu hǎo ma? Yǒu méiyǒu lādùzi?",
              en: "Please open your mouth and say 'ah' so I can check your throat. Hmm, it's a bit red and swollen. How's your appetite? Any diarrhea?",
              id: "Silakan buka mulut bilang 'aa', saya periksa tenggorokan. Hmm, agak merah bengkak. Nafsu makan bagaimana? Ada diare?",
              vi: "Vui lòng há miệng nói 'a' để tôi khám họng. Ừm, họng hơi đỏ sưng. Bạn ăn uống có ngon miệng không? Có bị tiêu chảy không?",
              tl: "Pakibuka po ang bibig at magsabi ng 'ah' para tingnan ang lalamunan. Medyo namamaga po. Kumusta ang gana sa pagkain? Nagtatae po ba?"
            },
            choices: [
              {
                correct: true,
                zh: "沒有拉肚子，只是比較沒有胃口。",
                pinyin: "Méiyǒu lādùzi, zhǐshì bǐjiào méiyǒu wèikǒu.",
                en: "No diarrhea — I just don't have much of an appetite.",
                id: "Tidak diare, hanya kurang nafsu makan.",
                vi: "Không bị tiêu chảy, chỉ là hơi kém ăn thôi ạ.",
                tl: "Hindi po nagtatae, medyo wala lang pong gana kumain.",
                feedback: {
                  en: "Great! You understood 胃口 (appetite) and 拉肚子 (diarrhea) accurately.",
                  id: "Bagus! Anda memahami kata 胃口 (nafsu makan) dan 拉肚子 (diare) dengan tepat.",
                  vi: "Rất tốt! Bạn đã hiểu đúng 胃口 (khẩu vị) và 拉肚子 (tiêu chảy).",
                  tl: "Magaling! Naintindihan mo nang tama ang 胃口 at 拉肚子."
                }
              }
            ]
          },
          {
            id: "med2a_t3",
            mood: "helpful",
            npc: {
              zh: "檢查起來是一般的急性感冒。我開三天的藥給您，多喝溫水、多休息，通常幾天就會改善。",
              pinyin: "Jiǎnchá qǐlái shì yìbān de jíxìng gǎnmào. Wǒ kāi sān tiān de yào gěi nín, duō hē wēnshuǐ, duō xiūxí, tōngcháng jǐ tiān jiù huì gǎishàn.",
              en: "It looks like a common acute cold. I'll prescribe 3 days of medicine — drink warm water, get plenty of rest, and it usually improves in a few days.",
              id: "Hasilnya flu biasa. Saya beri resep obat untuk 3 hari — banyak minum air hangat dan istirahat, biasanya membaik dalam beberapa hari.",
              vi: "Khám thấy chỉ là cảm cúm thông thường. Tôi kê đơn thuốc 3 ngày — nhớ uống nhiều nước ấm, nghỉ ngơi nhiều, vài ngày sẽ đỡ.",
              tl: "Karaniwang sipon at trangkaso lang po ito. Magrereseta ako ng 3 araw na gamot — uminom ng maligamgam na tubig at magpahinga."
            },
            choices: [
              {
                correct: true,
                zh: "謝謝醫師！因為明天要請病假，請問可以開一張診斷證明書嗎？",
                pinyin: "Xièxie yīshī! Yīnwèi míngtiān yào qǐng bìngjià, qǐngwèn kěyǐ kāi yì zhāng zhěnduàn zhèngmíngshū ma?",
                en: "Thank you Doctor! Since I need to take sick leave tomorrow, could you write a medical certificate?",
                id: "Terima kasih Dokter! Karena besok perlu izin sakit, bolehkah dibuatkan surat keterangan sakit?",
                vi: "Cảm ơn bác sĩ! Vì ngày mai tôi cần xin nghỉ ốm, bác sĩ có thể cấp giấy chứng nhận khám bệnh được không?",
                tl: "Salamat po Dok! Dahil magsi-sick leave ako bukas, puwede po bang humingi ng medical certificate?",
                feedback: {
                  en: "Super practical! 請病假 (take sick leave) and 診斷證明書 (medical certificate) are essential workplace phrases.",
                  id: "Sangat praktis! 請病假 (izin sakit) dan 診斷證明書 sangat penting untuk tempat kerja.",
                  vi: "Rất thiết thực! 請病假 (xin nghỉ ốm) và 診斷證明書 rất cần thiết khi đi làm.",
                  tl: "Napakapraktikal! Mahalagang alam ang 請病假 at 診斷證明書 sa trabaho."
                }
              },
              {
                correct: false,
                zh: "請從三號出口出去。",
                pinyin: "Qǐng cóng sān hào chūkǒu chūqù.",
                en: "Please go out through Exit 3.",
                id: "Silakan keluar dari Pintu 3.",
                vi: "Vui lòng ra ở Lối ra 3.",
                tl: "Lumabas po sa Exit 3.",
                feedback: {
                  en: "Ask Dr. Wu for a medical certificate (診斷證明書) for your sick leave tomorrow!",
                  id: "Minta surat keterangan sakit (診斷證明書) kepada Dokter Wu untuk izin sakit besok!",
                  vi: "Hãy hỏi bác sĩ cấp giấy chứng nhận khám bệnh (診斷證明書) để xin nghỉ ốm nhé!",
                  tl: "Humingi kay Dr. Wu ng medical certificate (診斷證明書) para sa sick leave bukas!"
                }
              }
            ]
          },
          {
            id: "med2a_t4",
            mood: "happy",
            npc: {
              zh: "沒問題，我現在幫您開好。等等去外面櫃台領取診斷證明書，再去藥局領藥喔！",
              pinyin: "Méi wèntí, wǒ xiànzài bāng nín kāihǎo. Děngděng qù wàimiàn guìtái lǐngqǔ zhěnduàn zhèngmíngshū, zài qù yàojú lǐngyào o!",
              en: "No problem, I'll issue it now. Pick up the certificate at the front desk, then head to the pharmacy for your medicine!",
              id: "Siap, saya buatkan sekarang. Nanti ambil suratnya di meja depan, lalu ambil obat di apotek ya!",
              vi: "Không vấn đề gì, tôi viết ngay đây. Lát nữa ra quầy trước lấy giấy rồi sang nhà thuốc lấy thuốc nhé!",
              tl: "Walang problema, gagawin ko ngayon. Kunin po sa front desk ang certificate, tapos kunin ang gamot sa botika!"
            },
            choices: [
              {
                correct: true,
                zh: "太感謝吳醫師了，謝謝您！",
                pinyin: "Tài gǎnxiè Wú yīshī le, xièxie nín!",
                en: "Thank you so much Dr. Wu!",
                id: "Terima kasih banyak Dokter Wu!",
                vi: "Cảm ơn bác sĩ Ngô nhiều lắm!",
                tl: "Maraming salamat po Dr. Wu!",
                feedback: {
                  en: "Now let's step over to the pharmacy counter in Chapter 3 to pick up your medicine!",
                  id: "Sekarang mari menuju apotek di Bab 3 untuk mengambil obat Anda!",
                  vi: "Bây giờ hãy sang nhà thuốc ở Chương 3 để lấy thuốc nhé!",
                  tl: "Pumunta na tayo sa botika sa Kabanata 3 para kunin ang gamot!"
                }
              }
            ]
          }
        ]
      },
      // --- Healthcare Chapter 3 (5 turns) ---
      {
        id: "clinic_pharmacy",
        characterId: "doctor",
        zhTitle: "藥局領藥與用藥說明",
        title: {
          en: "Chapter 3: Picking Up Medicine & Dosage",
          id: "Bab 3: Mengambil Obat & Aturan Minum",
          vi: "Chương 3: Lấy Thuốc & Hướng Dẫn Dùng Thuốc",
          tl: "Kabanata 3: Pagkuha ng Gamot at Paraan ng Pag-inom"
        },
        vocabIds: ["v_lingyao", "v_guomin", "v_fanhou", "v_shishui", "v_fashao"],
        culturalTip: {
          en: "Look for 飯後 (after meals), 飯前 (before meals), and 睡前 (before sleep) printed on your Taiwan medicine bag (藥袋). Always ask if a cold pill makes you sleepy (會想睡覺嗎) if you ride a scooter or drive!",
          id: "Perhatikan tulisan 飯後 (setelah makan), 飯前 (sebelum makan), dan 睡前 (sebelum tidur) di kantong obat. Selalu tanyakan apakah obat menyebabkan kantuk jika Anda mengendarai motor!",
          vi: "Hãy xem kỹ chữ 飯後 (sau ăn), 飯前 (trước ăn), 睡前 (trước khi ngủ) trên túi thuốc. Nhớ hỏi thuốc có gây buồn ngủ không nếu bạn chạy xe máy!",
          tl: "Tingnan ang 飯後 (pagkatapos kumain), 飯前 (bago kumain), at 睡前 (bago matulog) sa supot ng gamot. Magtanong kung nakakaantok ito kung nagmamaneho ka!"
        },
        turns: [
          {
            id: "med3_t1",
            mood: "helpful",
            npc: {
              zh: "二十八號請來領藥！這是您的藥袋，我跟您說明一下怎麼吃。",
              pinyin: "Èrshíbā hào qǐng lái lǐngyào! Zhè shì nín de yàodài, wǒ gēn nín shuōmíng yíxià zěnme chī.",
              en: "Number 28, please come pick up your medicine! Here is your medicine bag — let me explain how to take it.",
              id: "Nomor 28 silakan ambil obat! Ini kantong obat Anda, saya jelaskan cara minumnya ya.",
              vi: "Số 28 mời đến lấy thuốc! Đây là túi thuốc của bạn, tôi hướng dẫn cách uống nhé.",
              tl: "Numero 28, kunin na po ang gamot! Ito ang supot ng gamot, ipapaliwanag ko kung paano inumin."
            },
            choices: [
              {
                correct: true,
                zh: "好的，麻煩藥師說慢一點，謝謝您！",
                pinyin: "Hǎo de, máfán yàoshī shuō màn yìdiǎn, xièxie nín!",
                en: "Okay — could you please speak a little slowly, Pharmacist? Thank you!",
                id: "Baik, mohon bicara sedikit lebih pelan ya Apoteker, terima kasih!",
                vi: "Vâng, phiền dược sĩ nói chậm một chút nhé, cảm ơn anh!",
                tl: "Sige po, pakibagalan po nang kaunti ang pagsasalita, salamat po!",
                feedback: {
                  en: "Golden phrase! 麻煩說慢一點 (please speak a little slowly) is polite and works everywhere in Taiwan!",
                  id: "Kalimat emas! 麻煩說慢一點 (tolong bicara lebih pelan) sangat sopan dan berguna di mana saja!",
                  vi: "Câu nói vàng! 麻煩說慢一點 (phiền nói chậm một chút) rất lịch sự và hữu ích ở mọi nơi!",
                  tl: "Napakahalagang linya! Laging magalang at epektibo ang 麻煩說慢一點!"
                }
              }
            ]
          },
          {
            id: "med3_t2",
            mood: "helpful",
            npc: {
              zh: "沒問題！這袋是三天的藥，一天三次，飯後吃一包，配溫開水。另外這顆白色的退燒藥，有發燒超過 38 度再吃。",
              pinyin: "Méi wèntí! Zhè dài shì sān tiān de yào, yìtiān sāncì, fànhòu chī yì bāo, pèi wēn kāishuǐ. Lìngwài zhè kē báisè de tuìshāoyào, yǒu fāshāo chāoguò sānshíbā dù zài chī.",
              en: "Of course! This bag is 3 days of medicine: 3 times a day, one packet after meals with warm water. And take this white fever pill only if your fever goes over 38°C.",
              id: "Siap! Ini obat 3 hari: tiga kali sehari, satu bungkus setelah makan dengan air hangat. Pil putih penurun panas ini diminum hanya jika demam di atas 38 derajat.",
              vi: "Được ngay! Túi này là thuốc 3 ngày: ngày 3 lần, mỗi lần 1 gói sau bữa ăn với nước ấm. Viên hạ sốt màu trắng này chỉ uống khi sốt trên 38 độ.",
              tl: "Walang problema! Ito ay 3 araw na gamot: 3 beses sa isang araw, isang pakete pagkatapos kumain na may maligamgam na tubig. Itong puting pampababa ng lagnat, inumin lang kung lagpas 38°C."
            },
            choices: [
              {
                correct: true,
                zh: "一天三次、飯後吃，發燒才吃白色的藥。請問吃了這個藥會想睡覺嗎？",
                pinyin: "Yìtiān sāncì, fànhòu chī, fāshāo cái chī báisè de yào. Qǐngwèn chī le zhège yào huì xiǎng shuìjiào ma?",
                en: "Three times a day after meals, and the white pill only for fever. Will this medicine make me sleepy?",
                id: "Tiga kali sehari setelah makan, pil putih hanya saat demam. Apakah obat ini membuat mengantuk?",
                vi: "Ngày ba lần sau ăn, sốt mới uống viên trắng. Xin hỏi uống thuốc này có bị buồn ngủ không?",
                tl: "Tatlong beses pagkatapos kumain, puting tableta kapag may lagnat lang. Nakakaantok po ba ito?",
                feedback: {
                  en: "Brilliant! Confirming dosage + checking for drowsiness (想睡覺) keeps you safe on the road and at work.",
                  id: "Cerdas sekali! Memastikan dosis dan efek kantuk menjaga keselamatan Anda.",
                  vi: "Rất thông minh! Xác nhận liều dùng và hỏi tác dụng gây buồn ngủ giúp bạn an toàn khi đi đường.",
                  tl: "Napakagaling! Ligtas ka kapag alam mo kung nakakaantok ang gamot."
                }
              },
              {
                correct: false,
                zh: "飯前吃，一天一次嗎？",
                pinyin: "Fànqián chī, yìtiān yícì ma?",
                en: "Before meals, once a day?",
                id: "Sebelum makan, sekali sehari?",
                vi: "Uống trước ăn, ngày một lần ạ?",
                tl: "Bago kumain, isang beses sa isang araw?",
                feedback: {
                  en: "Careful! The pharmacist said 一天三次 (3 times a day) and 飯後吃 (AFTER meals). Try confirming again!",
                  id: "Hati-hati! Apoteker bilang 一天三次 (3 kali sehari) dan 飯後吃 (SETELAH makan). Coba lagi!",
                  vi: "Cẩn thận nhé! Dược sĩ nói 一天三次 (ngày 3 lần) và 飯後吃 (SAU bữa ăn). Thử lại nhé!",
                  tl: "Ingat! 一天三次 (3 beses) at 飯後吃 (PAGKATAPOS kumain) ang sabi ng parmasyutiko!"
                }
              }
            ]
          },
          {
            id: "med3_t3",
            mood: "helpful",
            npc: {
              zh: "會有一點點想睡覺喔！所以吃藥後盡量不要騎機車，也不要喝酒或喝咖啡。",
              pinyin: "Huì yǒu yìdiǎndiǎn xiǎng shuìjiào o! Suǒyǐ chīyào hòu jìnliàng búyào qí jīchē, yě búyào hējiǔ huò hē kāfēi.",
              en: "It may make you a little drowsy! So try not to ride a scooter after taking it, and avoid alcohol or coffee.",
              id: "Akan sedikit mengantuk ya! Jadi hindari naik motor setelah minum obat, dan jangan minum alkohol atau kopi.",
              vi: "Sẽ hơi buồn ngủ một chút đó! Vì vậy sau khi uống thuốc hạn chế chạy xe máy, cũng đừng uống rượu hay cà phê.",
              tl: "Medyo nakakaantok po! Kaya iwasang mag-motor pagkatapos uminom, at huwag muna uminom ng alak o kape."
            },
            choices: [
              {
                correct: true,
                zh: "我知道了，我不騎車也不喝咖啡。如果三天後還沒好怎麼辦？",
                pinyin: "Wǒ zhīdào le, wǒ bù qíchē yě bù hē kāfēi. Rúguǒ sān tiān hòu hái méihǎo zěnme bàn?",
                en: "Got it — no scooter and no coffee. What should I do if I'm not better after 3 days?",
                id: "Mengerti, saya tidak naik motor dan tidak minum kopi. Bagaimana jika setelah 3 hari belum sembuh?",
                vi: "Tôi hiểu rồi, tôi không chạy xe cũng không uống cà phê. Nếu sau 3 ngày vẫn chưa khỏi thì sao ạ?",
                tl: "Naintindihan ko po, hindi ako magmo-motor at magkakape. Paano po kung hindi pa magaling pagkatapos ng 3 araw?",
                feedback: {
                  en: "Great self-care! Knowing when to return for a follow-up is super helpful.",
                  id: "Sangat bagus! Mengetahui kapan harus kontrol kembali sangat membantu.",
                  vi: "Rất tốt! Biết khi nào cần tái khám giúp bạn chăm sóc sức khỏe tốt hơn.",
                  tl: "Magaling! Mahalagang alam kung kailan dapat bumalik sa doktor."
                }
              }
            ]
          },
          {
            id: "med3_t4",
            mood: "happy",
            npc: {
              zh: "如果三天後還是發燒或不舒服，記得帶著藥袋回來給吳醫師複診喔。祝您早日康復！",
              pinyin: "Rúguǒ sān tiān hòu háishì fāshāo huò bù shūfu, jìde dàizhe yàodài huílái gěi Wú yīshī fùzhěn o. Zhù nín zǎorì kāngfù!",
              en: "If you still have a fever or feel unwell after 3 days, bring your medicine bag back to see Dr. Wu for a follow-up. Get well soon!",
              id: "Jika setelah 3 hari masih demam atau kurang sehat, bawa kantong obatnya kembali untuk kontrol ya. Semoga lekas sembuh!",
              vi: "Nếu sau 3 ngày vẫn sốt hoặc khó chịu, nhớ mang túi thuốc quay lại tái khám nhé. Chúc bạn mau khỏe!",
              tl: "Kung may lagnat pa rin pagkatapos ng 3 araw, dalhin ang supot ng gamot at bumalik kay Dr. Wu. Pagaling ka!"
            },
            choices: [
              {
                correct: true,
                zh: "好的，非常謝謝藥師，再見！",
                pinyin: "Hǎo de, fēicháng xièxie yàoshī, zàijiàn!",
                en: "Okay, thank you very much Pharmacist, goodbye!",
                id: "Baik, terima kasih banyak Apoteker, sampai jumpa!",
                vi: "Vâng, cảm ơn dược sĩ rất nhiều, tạm biệt!",
                tl: "Sige po, maraming salamat, paalam!",
                feedback: {
                  en: "All 3 Healthcare chapters complete! You can navigate Taiwan clinics and pharmacies with confidence.",
                  id: "Semua 3 bab Klinik & Kesehatan selesai! Anda siap berobat di klinik Taiwan dengan percaya diri.",
                  vi: "Hoàn thành cả 3 chương Phòng Khám & Y Tế! Bạn đã rất tự tin khi đi khám tại Đài Loan.",
                  tl: "Tapos na lahat ng 3 kabanata sa Klinika at Kalusugan!"
                }
              }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // GAME 4: SUPERMARKET & CONVENIENCE STORE (便利商店・超市)
  // =========================================================================
  {
    id: "supermarket",
    gamePage: "games/supermarket.html",
    zh: "便利商店・超市",
    pinyin: "Biànlì Shāngdiàn・Chāoshì",
    characterId: "store_clerk",
    bgFile: "assets/backgrounds/supermarket.jpg",
    themeColor: "#a84628",
    intro: {
      kicker: {
        en: "Tanzi, Taichung · 24H Corner Store",
        id: "Tanzi, Taichung · Minimarket 24 Jam",
        vi: "Tanzi, Đài Trung · Cửa Hàng Tiện Lợi 24H",
        tl: "Tanzi, Taichung · 24H Convenience Store"
      },
      welcomeZh: "歡迎光臨，潭子便利商店。",
      welcomePinyin: "Huānyíng guānglín, Tánzi Biànlì Shāngdiàn.",
      welcome: {
        en: "Welcome to the Tanzi Corner Store.",
        id: "Selamat datang di Minimarket Tanzi.",
        vi: "Chào mừng đến Cửa Hàng Tiện Lợi Tanzi.",
        tl: "Maligayang pagdating sa Convenience Store sa Tanzi."
      },
      atmosphere: {
        en: "Pick up parcels, pay bills, or grab dinner and coffee with A-Jie.",
        id: "Ambil paket, bayar tagihan, atau beli makan dan kopi bersama A-Jie.",
        vi: "Nhận hàng, đóng hóa đơn, hay mua bữa tối và cà phê cùng A Kiệt.",
        tl: "Kumuha ng parcel, magbayad ng bill, o bumili ng hapunan at kape kay A-Jie."
      }
    },
    pocketItems: [
      {
        id: "item_str_bento",
        vocabId: "v_weibo",
        zh: "便當",
        pinyin: "biàndāng",
        label: { en: "Bento Box", id: "Nasi Kotak", vi: "Cơm hộp", tl: "Bento Box" },
        note: {
          en: "Hand your chilled bento box to the clerk and ask: 可以幫我微波嗎？ (Can you microwave this?)",
          id: "Berikan nasi kotak ke kasir dan tanyakan: 可以幫我微波嗎？ (Bisa dihangatkan?)",
          vi: "Đưa hộp cơm cho nhân viên và hỏi: 可以幫我微波嗎？ (Có thể hâm nóng giúp tôi không?)",
          tl: "Ibigay ang bento sa kahera at itanong: 可以幫我微波嗎？ (Puwede bang paki-microwave?)"
        }
      },
      {
        id: "item_str_bag",
        vocabId: "v_gouwudai",
        zh: "環保袋",
        pinyin: "huánbǎodài",
        label: { en: "Reusable Bag", id: "Tas Belanja", vi: "Túi vải", tl: "Eco-Bag" },
        note: {
          en: "Show your reusable bag when the clerk asks if you need a shopping bag (購物袋).",
          id: "Tunjukkan tas belanja Anda saat kasir menawarkan kantong plastik (購物袋).",
          vi: "Giơ túi vải riêng khi nhân viên hỏi bạn có cần túi đựng đồ (購物袋) không.",
          tl: "Ipakita ang eco-bag kapag nagtanong ang kahera kung kailangan ng shopping bag (購物袋)."
        }
      },
      {
        id: "item_str_bill",
        vocabId: "v_jiaofei",
        zh: "電費單",
        pinyin: "diànfèidān",
        label: { en: "Electric Bill", id: "Tagihan Listrik", vi: "Hóa đơn điện", tl: "Electric Bill" },
        note: {
          en: "Bring any barcoded utility or phone bill to pay in cash 24/7 at the counter.",
          id: "Bawa tagihan listrik atau telepon ber-barcode untuk dibayar tunai 24 jam di kasir.",
          vi: "Mang hóa đơn có mã vạch đến quầy để đóng tiền mặt 24/7.",
          tl: "Dalhin ang bill na may barcode para magbayad ng cash 24/7 sa kahera."
        }
      },
      {
        id: "item_str_card",
        vocabId: "v_youyouka",
        zh: "悠遊卡",
        pinyin: "Yōuyóukǎ",
        label: { en: "EasyCard", id: "EasyCard", vi: "Thẻ EasyCard", tl: "EasyCard" },
        note: {
          en: "Tap at the checkout reader to pay for food, drinks, and coffee in one second.",
          id: "Tempel di alat kasir untuk membayar makanan, minuman, dan kopi dalam sekejap.",
          vi: "Chạm vào máy tại quầy để thanh toán đồ ăn, nước uống và cà phê trong một giây.",
          tl: "I-tap sa reader sa kahera para magbayad agad ng pagkain, inumin, at kape."
        }
      }
    ],
    name: {
      en: "Supermarket & Convenience Store",
      id: "Supermarket & Minimarket",
      vi: "Siêu Thị & Cửa Hàng Tiện Lợi",
      tl: "Supermarket at Convenience Store"
    },
    description: {
      en: "Find groceries, heat up bento boxes, handle bag & receipt questions, pick up parcels, pay bills, and order fresh coffee.",
      id: "Cari belanjaan, hangatkan makanan, jawab pertanyaan kasir, ambil paket, bayar tagihan, dan pesan kopi segar.",
      vi: "Tìm hàng hóa, hâm nóng cơm hộp, trả lời câu hỏi thanh toán, lấy hàng online, đóng hóa đơn và gọi cà phê.",
      tl: "Maghanap ng bilihin, magpainit ng bento, sumagot sa kahera, kumuha ng parcel, magbayad ng bill, at umorder ng kape."
    },
    hotspots: [
      {
        id: "hs_str_drinks",
        x: 23,
        y: 44,
        vocabId: "v_jiezhang",
        labelZh: "冷藏飲料區",
        pinyin: "lěngcáng yǐnliàoqū",
        tip: {
          en: "Chilled drinks & milk cooler — grab teas, milk, or juice and bring them to the checkout counter (結帳).",
          id: "Lemari pendingin minuman & susu — ambil minuman lalu bawa ke kasir (結帳).",
          vi: "Tủ đồ uống & sữa lạnh — chọn đồ uống rồi mang ra quầy thanh toán (結帳).",
          tl: "Cooler ng malamig na inumin at gatas — kunin at dalhin sa kahera (結帳)."
        }
      },
      {
        id: "hs_str_eggs",
        x: 84,
        y: 52,
        vocabId: "v_chayedan",
        labelZh: "茶葉蛋",
        pinyin: "cháyèdàn",
        tip: {
          en: "Taiwan's iconic simmered tea eggs (茶葉蛋) — scoop them into a small paper bag with tongs and pay at the counter!",
          id: "Telur teh khas Taiwan (茶葉蛋) — ambil sendiri pakai penjepit ke kantong kertas lalu bayar di kasir!",
          vi: "Trứng trà nổi tiếng Đài Loan (茶葉蛋) — tự gắp vào túi giấy nhỏ rồi mang ra quầy tính tiền!",
          tl: "Sikat na tea egg sa Taiwan (茶葉蛋) — kumuha gamit ang sipit sa maliit na supot at bayaran sa kahera!"
        }
      },
      {
        id: "hs_str_coffee",
        x: 74,
        y: 46,
        vocabId: "v_wutang",
        labelZh: "現煮咖啡",
        pinyin: "xiànzhǔ kāfēi",
        tip: {
          en: "Freshly brewed coffee bar! Ask for 無糖少冰 (no sugar, less ice) or 熱拿鐵 (hot latte) right at the counter.",
          id: "Kopi seduh segar! Pesan 無糖少冰 (tanpa gula sedikit es) atau 熱拿鐵 (latte panas) langsung di kasir.",
          vi: "Quầy cà phê pha máy! Gọi 無糖少冰 (không đường ít đá) hoặc 熱拿鐵 (latte nóng) ngay tại quầy.",
          tl: "Bagong timplang kape! Umorder ng 無糖少冰 (walang asukal, kaunting yelo) o 熱拿鐵 (hot latte) sa kahera."
        }
      },
      {
        id: "hs_str_pos",
        x: 8,
        y: 52,
        vocabId: "v_fapiao",
        labelZh: "結帳・發票",
        pinyin: "jiézhàng · fāpiào",
        tip: {
          en: "Every Taiwan receipt (發票) is a free bi-monthly lottery ticket worth up to NT$10 million!",
          id: "Setiap struk Taiwan (發票) adalah tiket undian gratis berhadiah hingga 10 juta NT!",
          vi: "Mỗi hóa đơn Đài Loan (發票) là một vé xổ số miễn phí trúng tới 10 triệu Đài tệ!",
          tl: "Bawat resibo sa Taiwan (發票) ay libreng ticket sa lottery na hanggang NT$10 milyon ang premyo!"
        }
      }
    ],
    episodes: [
      // --- Supermarket Chapter 1 (6 turns) ---
      {
        id: "store_checkout",
        characterId: "store_clerk",
        zhTitle: "找商品、微波與結帳",
        title: {
          en: "Chapter 1: Finding Groceries & Checking Out",
          id: "Bab 1: Cari Belanjaan & Bayar di Kasir",
          vi: "Chương 1: Tìm Hàng, Hâm Nóng & Thanh Toán",
          tl: "Kabanata 1: Paghahanap ng Bilihin at Pagbabayad"
        },
        vocabIds: ["v_weibo", "v_gouwudai", "v_fapiao", "v_jiezhang", "v_duoshaoqian"],
        culturalTip: {
          en: "Almost every store clerk in Taiwan asks two rapid questions at checkout: 需要購物袋嗎？ (Need a bag?) and 發票要印嗎 / 有載具嗎？ (Print receipt or digital carrier?).",
          id: "Hampir setiap kasir di Taiwan menanyakan dua hal cepat: 需要購物袋嗎？ (Perlu kantong?) dan 發票要印嗎？ (Cetak struk?).",
          vi: "Hầu như nhân viên thu ngân nào ở Đài Loan cũng hỏi nhanh hai câu: 需要購物袋嗎？ (Cần túi không?) và 發票要印嗎？ (Có in hóa đơn không?).",
          tl: "Halos lahat ng kahera sa Taiwan ay mabilis na nagtatanong ng dalawang bagay: 需要購物袋嗎？ (Kailangan ng bag?) at 發票要印嗎？ (Ipi-print ba ang resibo?)."
        },
        turns: [
          {
            id: "str1_t1",
            mood: "happy",
            npc: {
              zh: "歡迎光臨！請問今天想找什麼商品嗎？",
              pinyin: "Huānyíng guānglín! Qǐngwèn jīntiān xiǎng zhǎo shénme shāngpǐn ma?",
              en: "Welcome! Are you looking for any particular item today?",
              id: "Selamat datang! Sedang mencari barang tertentu hari ini?",
              vi: "Chào mừng quý khách! Hôm nay bạn muốn tìm sản phẩm nào ạ?",
              tl: "Tuloy po! May partikular po ba kayong hinahanap ngayon?"
            },
            choices: [
              {
                correct: true,
                zh: "不好意思，請問牛奶和鮮奶放在哪一區？",
                pinyin: "Bùhǎoyìsi, qǐngwèn niúnǎi hé xiānnǎi fàng zài nǎ yì qū?",
                en: "Excuse me, which section are the milk and fresh milk in?",
                id: "Permisi, susu segar diletakkan di bagian mana ya?",
                vi: "Xin lỗi, xin hỏi sữa tươi để ở khu nào ạ?",
                tl: "Pasensya na po, saang bahagi po nakalagay ang gatas?",
                feedback: {
                  en: "Natural and polite! 放在哪一區 (which section is it in?) works in any supermarket or convenience store.",
                  id: "Alami dan sopan! 放在哪一區 bisa dipakai di supermarket maupun minimarket.",
                  vi: "Tự nhiên và lịch sự! 放在哪一區 dùng được ở mọi siêu thị hay cửa hàng tiện lợi.",
                  tl: "Natural at magalang! Magagamit ang 放在哪一區 sa kahit anong tindahan."
                }
              },
              {
                correct: false,
                zh: "我要報案，我迷路了。",
                pinyin: "Wǒ yào bào'àn, wǒ mílù le.",
                en: "I want to file a police report, I'm lost.",
                id: "Saya mau melapor polisi, saya tersesat.",
                vi: "Tôi muốn trình báo cảnh sát, tôi bị lạc.",
                tl: "Gusto kong mag-ulat sa pulis, naliligaw ako.",
                feedback: {
                  en: "You're shopping at the store! Ask Clerk A-Jie where the milk is (牛奶放在哪一區).",
                  id: "Anda sedang belanja! Tanyakan Kasir A-Jie di mana letak susu.",
                  vi: "Bạn đang ở cửa hàng! Hãy hỏi nhân viên sữa tươi để ở đâu nhé.",
                  tl: "Namimili ka sa tindahan! Itanong kay A-Jie kung nasaan ang gatas."
                }
              }
            ]
          },
          {
            id: "str1_t2",
            mood: "helpful",
            npc: {
              zh: "鮮奶在左邊冷藏櫃的第二層喔！拿好後可以直接過來結帳。",
              pinyin: "Xiānnǎi zài zuǒbiān lěngcángguì de dì èr céng o! Náhǎo hòu kěyǐ zhíjiē guòlái jiézhàng.",
              en: "Fresh milk is on the second shelf of the cooler on the left! Once you grab it, come right over to check out.",
              id: "Susu segar ada di rak kedua lemari pendingin sebelah kiri! Setelah diambil langsung ke kasir ya.",
              vi: "Sữa tươi ở ngăn thứ hai tủ lạnh bên trái ạ! Lấy xong bạn có thể ra thẳng đây thanh toán.",
              tl: "Nasa ikalawang istante ng cooler sa kaliwa ang fresh milk! Pagkakuha mo, diretso na rito para magbayad."
            },
            choices: [
              {
                correct: true,
                zh: "找到了，我要結帳！請問這個便當可以幫我微波嗎？",
                pinyin: "Zhǎodào le, wǒ yào jiézhàng! Qǐngwèn zhège biàndāng kěyǐ bāng wǒ wéibō ma?",
                en: "Found it, I'd like to check out! Could you please microwave this bento for me?",
                id: "Ketemu, saya mau bayar! Bisakah nasi kotak ini tolong dihangatkan?",
                vi: "Tìm thấy rồi, tôi muốn thanh toán! Hộp cơm này có thể hâm nóng giúp tôi không?",
                tl: "Nakita ko na, magbabayad na po ako! Puwede po bang paki-microwave itong bento?",
                feedback: {
                  en: "Just like a local! Clerks gladly heat up bento boxes, rice balls, and pasta for free.",
                  id: "Seperti warga lokal! Kasir dengan senang hati menghangatkan nasi kotak secara gratis.",
                  vi: "Như người bản xứ! Nhân viên luôn hâm nóng cơm hộp miễn phí.",
                  tl: "Parang lokal ka na! Libreng ipinapainit sa microwave ang bento sa Taiwan."
                }
              }
            ]
          },
          {
            id: "str1_t3",
            mood: "helpful",
            npc: {
              zh: "沒問題，馬上幫您微波！請問需要買購物袋嗎？",
              pinyin: "Méi wèntí, mǎshàng bāng nín wéibō! Qǐngwèn xūyào mǎi gòuwùdài ma?",
              en: "No problem, microwaving it right now! Do you need to buy a shopping bag?",
              id: "Siap, langsung dihangatkan! Perlu beli kantong belanja?",
              vi: "Được ngay, tôi hâm nóng liền! Bạn có cần mua túi đựng đồ không?",
              tl: "Walang problema, ipapainit na! Kailangan po bang bumili ng shopping bag?"
            },
            choices: [
              {
                correct: true,
                zh: "不用購物袋，我自己有帶環保袋。",
                pinyin: "Búyòng gòuwùdài, wǒ zìjǐ yǒu dài huánbǎodài.",
                en: "No bag needed — I brought my own reusable bag.",
                id: "Tidak perlu kantong — saya bawa tas belanja sendiri.",
                vi: "Không cần túi đâu — tôi tự mang túi vải đi rồi.",
                tl: "Hindi na po kailangan ng bag — may dala akong sariling eco-bag.",
                feedback: {
                  en: "Eco-friendly! In Taiwan, plastic bags cost NT$1–2, so bringing a 環保袋 (reusable bag) is super common.",
                  id: "Ramah lingkungan! Di Taiwan kantong plastik berbayar 1–2 NT, membawa tas sendiri sangat umum.",
                  vi: "Thân thiện môi trường! Ở Đài Loan túi nilon tính phí 1–2 tệ nên mang túi riêng rất phổ biến.",
                  tl: "Eco-friendly! May bayad ang plastic bag sa Taiwan kaya uso ang pagdadala ng sariling eco-bag."
                }
              },
              {
                correct: false,
                zh: "我在第二月台。",
                pinyin: "Wǒ zài dì èr yuètái.",
                en: "I'm at Platform 2.",
                id: "Saya di Peron 2.",
                vi: "Tôi đang ở Sân ga 2.",
                tl: "Nasa Platform 2 ako.",
                feedback: {
                  en: "Clerk A-Jie asked if you need a shopping bag (購物袋) — reply whether you need one!",
                  id: "Kasir menanyakan apakah Anda perlu kantong belanja (購物袋)!",
                  vi: "Nhân viên đang hỏi bạn có cần túi đựng đồ (購物袋) không!",
                  tl: "Tinanong ng kahera kung kailangan mo ng shopping bag (購物袋)!"
                }
              }
            ]
          },
          {
            id: "str1_t4",
            mood: "helpful",
            npc: {
              zh: "好的，環保很棒喔！那發票要印出來，還是要存手機載具呢？",
              pinyin: "Hǎo de, huánbǎo hěn bàng o! Nà fāpiào yào yìn chūlái, háishì yào cún shǒujī zàijù ne?",
              en: "Awesome, great for the environment! Would you like your receipt printed, or saved to a phone barcode carrier?",
              id: "Bagus sekali, ramah lingkungan! Struknya mau dicetak atau disimpan ke kode batang HP?",
              vi: "Tuyệt vời, bảo vệ môi trường! Hóa đơn bạn muốn in ra hay lưu vào mã điện tử trên điện thoại?",
              tl: "Ang galing, eco-friendly! Ipi-print po ba ang resibo, o ise-save sa phone barcode carrier?"
            },
            choices: [
              {
                correct: true,
                zh: "發票印出來就好。請問這樣總共多少錢？",
                pinyin: "Fāpiào yìn chūlái jiù hǎo. Qǐngwèn zhèyàng zǒnggòng duōshǎo qián?",
                en: "Just printing the receipt is fine. How much is the total?",
                id: "Cetak struknya saja. Totalnya berapa?",
                vi: "In hóa đơn ra là được ạ. Xin hỏi tổng cộng bao nhiêu tiền?",
                tl: "I-print na lang po ang resibo. Magkano po lahat?",
                feedback: {
                  en: "Smooth! Asking 總共多少錢 (how much total?) transitions naturally to payment.",
                  id: "Lancar! Menanyakan 總共多少錢 (total berapa?) langsung mengarah ke pembayaran.",
                  vi: "Rất mượt mà! Hỏi 總共多少錢 (tổng cộng bao nhiêu tiền?) rất tự nhiên.",
                  tl: "Napakaswabe! Natural na tanong ang 總共多少錢 bago magbayad."
                }
              }
            ]
          },
          {
            id: "str1_t5",
            mood: "happy",
            npc: {
              zh: "便當加鮮奶總共一百五十塊！便當好了，小心燙喔。請問刷悠遊卡還是付現金？",
              pinyin: "Biàndāng jiā xiānnǎi zǒnggòng yìbǎi wǔshí kuài! Biàndāng hǎo le, xiǎoxīn tàng o. Qǐngwèn shuā Yōuyóukǎ háishì fù xiànjīn?",
              en: "The bento plus milk is NT$150 total! Your bento is ready — careful, it's hot. Tap EasyCard or pay cash?",
              id: "Nasi kotak dan susu total 150 NT! Makanannya sudah hangat, hati-hati panas. Pakai EasyCard atau tunai?",
              vi: "Cơm hộp và sữa tươi tổng cộng 150 tệ! Cơm xong rồi, cẩn thận nóng nhé. Quẹt EasyCard hay tiền mặt?",
              tl: "NT$150 po lahat ang bento at gatas! Handa na ang bento — ingat at mainit. EasyCard po ba o cash?"
            },
            choices: [
              {
                correct: true,
                zh: "我刷悠遊卡。請問可以給我一雙免洗筷嗎？",
                pinyin: "Wǒ shuā Yōuyóukǎ. Qǐngwèn kěyǐ gěi wǒ yì shuāng miǎnxǐkuài ma?",
                en: "I'll tap my EasyCard. Could I please have a pair of chopsticks?",
                id: "Saya pakai EasyCard. Boleh minta sepasang sumpit?",
                vi: "Tôi quẹt EasyCard. Cho tôi xin một đôi đũa nhé?",
                tl: "EasyCard po. Puwede po bang makahingi ng chopsticks?",
                feedback: {
                  en: "Bonus phrase learned! 筷子 / 免洗筷 (chopsticks) and 湯匙 (spoon) are great to ask for with bento boxes.",
                  id: "Frasa bonus! Meminta sumpit (免洗筷) atau sendok (湯匙) sangat berguna saat beli makanan.",
                  vi: "Học thêm từ hữu ích! Đũa (免洗筷) và thìa (湯匙) rất hay dùng khi mua cơm hộp.",
                  tl: "Magandang dagdag na salita ang chopsticks (免洗筷)!"
                }
              }
            ]
          },
          {
            id: "str1_t6",
            mood: "happy",
            npc: {
              zh: "沒問題，筷子給您！這是您的發票，謝謝光臨，慢走喔！",
              pinyin: "Méi wèntí, kuàizi gěi nín! Zhè shì nín de fāpiào, xièxie guānglín, mànzǒu o!",
              en: "No problem, here are your chopsticks! Here's your receipt — thank you for coming, take care!",
              id: "Siap, ini sumpitnya! Ini struk Anda, terima kasih sudah berkunjung!",
              vi: "Được ngay, đũa của bạn đây! Đây là hóa đơn, cảm ơn quý khách!",
              tl: "Walang problema, ito po ang chopsticks at resibo ninyo — salamat po, ingat!",
            },
            choices: [
              {
                correct: true,
                zh: "謝謝您，掰掰！",
                pinyin: "Xièxie nín, bāibāi!",
                en: "Thank you, bye-bye!",
                id: "Terima kasih, dadah!",
                vi: "Cảm ơn bạn, tạm biệt!",
                tl: "Salamat po, bye-bye!",
                feedback: {
                  en: "Fun fact: 掰掰 (bāibāi = bye-bye) is super warm and common across Taiwan!",
                  id: "Fakta seru: 掰掰 (bāibāi) sangat hangat dan sering dipakai di seluruh Taiwan!",
                  vi: "Thú vị nè: 掰掰 (bāibāi) nghe cực kỳ thân thiện và phổ biến ở Đài Loan!",
                  tl: "Nakakatuwa: Napakadalas gamitin ang 掰掰 (bāibāi) sa buong Taiwan!"
                }
              }
            ]
          }
        ]
      },
      // --- Supermarket Chapter 2 (5 turns) ---
      {
        id: "store_parcel_bills",
        characterId: "store_clerk",
        zhTitle: "超商取貨與繳費服務",
        title: {
          en: "Chapter 2: Parcel Pickup & Paying Bills",
          id: "Bab 2: Ambil Paket & Bayar Tagihan",
          vi: "Chương 2: Lấy Hàng Online & Đóng Hóa Đơn",
          tl: "Kabanata 2: Pagkuha ng Parcel at Pagbabayad ng Bill"
        },
        vocabIds: ["v_quhuo", "v_mosanma", "v_jiaofei", "v_juliuzheng"],
        culturalTip: {
          en: "Taiwan convenience stores let you pick up online packages (取貨) with your name + last 3 phone digits (末三碼) and pay electricity, water, phone, and NHI bills (繳費) 24/7!",
          id: "Minimarket Taiwan bisa untuk ambil paket belanja online (取貨) dengan 3 digit terakhir HP (末三碼) dan bayar tagihan listrik, air, HP (繳費) 24 jam!",
          vi: "Cửa hàng tiện lợi Đài Loan cho nhận hàng online (取貨) bằng 3 số cuối điện thoại (末三碼) và đóng tiền điện, nước, mạng (繳費) 24/7!",
          tl: "Puwede kang kumuha ng online parcel (取貨) gamit ang huling 3 numero (末三碼) at magbayad ng bills (繳費) 24/7 sa convenience store!"
        },
        turns: [
          {
            id: "str2_t1",
            mood: "happy",
            npc: {
              zh: "歡迎光臨！請問今天需要什麼服務呢？",
              pinyin: "Huānyíng guānglín! Qǐngwèn jīntiān xūyào shénme fúwù ne?",
              en: "Welcome! What service can I help you with today?",
              id: "Selamat datang! Layanan apa yang Anda perlukan hari ini?",
              vi: "Chào mừng quý khách! Hôm nay tôi có thể giúp gì cho bạn ạ?",
              tl: "Tuloy po! Anong serbisyo po ang kailangan ninyo ngayon?"
            },
            choices: [
              {
                correct: true,
                zh: "您好，我要取貨，順便繳這張電費單。",
                pinyin: "Nínhǎo, wǒ yào qǔhuò, shùnbiàn jiǎo zhè zhāng diànfèidān.",
                en: "Hello, I'm here to pick up a parcel, and also pay this electricity bill.",
                id: "Halo, saya mau ambil paket, sekalian bayar tagihan listrik ini.",
                vi: "Xin chào, tôi muốn lấy hàng, tiện thể đóng luôn hóa đơn tiền điện này.",
                tl: "Magandang araw, kukuha po ako ng parcel at magbabayad na rin nitong bill ng kuryente.",
                feedback: {
                  en: "Awesome! 順便 (shùnbiàn = while I'm at it) makes your Chinese flow naturally.",
                  id: "Keren! Kata 順便 (sekalian) membuat bahasa Mandarin Anda sangat alami.",
                  vi: "Tuyệt vời! Dùng 順便 (tiện thể) nghe rất tự nhiên.",
                  tl: "Ang galing! Natural pakinggan ang 順便 (sabay na rin)."
                }
              },
              {
                correct: false,
                zh: "我一直發燒和咳嗽。",
                pinyin: "Wǒ yìzhí fāshāo hé késòu.",
                en: "I keep having a fever and coughing.",
                id: "Saya terus demam dan batuk.",
                vi: "Tôi cứ sốt và ho.",
                tl: "May lagnat at ubo po ako.",
                feedback: {
                  en: "Head to the Clinic if you're sick! Here, ask to pick up a parcel (取貨) and pay a bill (繳費).",
                  id: "Ke klinik kalau sedang sakit! Di sini katakan ingin ambil paket (取貨) dan bayar tagihan.",
                  vi: "Nếu ốm hãy đến phòng khám! Ở đây hãy nói lấy hàng (取貨) và đóng tiền điện.",
                  tl: "Pumunta sa klinika kung may sakit! Dito, sabihing kukuha ng parcel (取貨) at magbabayad ng bill."
                }
              }
            ]
          },
          {
            id: "str2_t2",
            mood: "helpful",
            npc: {
              zh: "好的！請問取貨的手機末三碼是什麼？還有大名怎麼稱呼？",
              pinyin: "Hǎo de! Qǐngwèn qǔhuò de shǒujī mò sānmǎ shì shénme? Háiyǒu dàmíng zěnme chēnghu?",
              en: "Sure! What are the last 3 digits of your phone number, and what name is on the package?",
              id: "Baik! 3 digit terakhir nomor HP berapa, dan atas nama siapa paketnya?",
              vi: "Vâng! 3 số cuối điện thoại là gì và tên người nhận là gì ạ?",
              tl: "Sige po! Ano ang huling 3 numero ng cellphone, at kanino po nakapangalan?"
            },
            choices: [
              {
                correct: true,
                zh: "末三碼是 5-2-8，這是我已經付款的包裹，給您看我的居留證。",
                pinyin: "Mò sānmǎ shì wǔ-èr-bā, zhè shì wǒ yǐjīng fùkuǎn de bāoguǒ, gěi nín kàn wǒ de jūliúzhèng.",
                en: "The last 3 digits are 5-2-8. It's a prepaid parcel, so here is my ARC card for ID.",
                id: "3 digit terakhir 5-2-8, paket sudah dibayar, ini kartu ARC saya sebagai identitas.",
                vi: "3 số cuối là 5-2-8, hàng đã thanh toán trước rồi, gửi bạn xem thẻ cư trú (ARC).",
                tl: "5-2-8 po ang huling 3 numero, bayad na po ito, ito po ang ARC card ko bilang ID.",
                feedback: {
                  en: "Spot on! Prepaid parcels (已經付款 / 0元包裹) always require showing your ARC or NHI card.",
                  id: "Tepat! Paket yang sudah dibayar selalu perlu menunjukkan kartu ARC atau NHI.",
                  vi: "Chính xác! Hàng đã thanh toán trước luôn cần xuất trình thẻ cư trú hoặc thẻ NHI.",
                  tl: "Tama! Laging kailangan ng ID (ARC o NHI) para sa bayad nang parcel."
                }
              }
            ]
          },
          {
            id: "str2_t3",
            mood: "helpful",
            npc: {
              zh: "核對完成，這是您的包裹！另外電費單金額是八百九十塊，請問現金繳費嗎？",
              pinyin: "Héduì wánchéng, zhè shì nín de bāoguǒ! Lìngwài diànfèidān jīn'é shì bābǎi jiǔshí kuài, qǐngwèn xiànjīn jiǎofèi ma?",
              en: "Verified — here is your parcel! Your electricity bill is NT$890 — will you pay in cash?",
              id: "Cocok, ini paket Anda! Tagihan listriknya 890 NT, bayar tunai ya?",
              vi: "Xác nhận xong, gói hàng của bạn đây! Hóa đơn tiền điện là 890 tệ, bạn trả tiền mặt nhé?",
              tl: "Kumpirmado, ito na ang parcel mo! NT$890 ang bill ng kuryente — cash po ba ang bayad?"
            },
            choices: [
              {
                correct: true,
                zh: "對，付現金。這是一千塊。",
                pinyin: "Duì, fù xiànjīn. Zhè shì yìqiān kuài.",
                en: "Yes, cash. Here is NT$1,000.",
                id: "Ya, tunai. Ini 1.000 NT.",
                vi: "Vâng, tiền mặt ạ. Đây là 1.000 tệ.",
                tl: "Opo, cash. Ito po ang NT$1,000.",
                feedback: {
                  en: "Good to know: utility bills in Taiwan convenience stores are usually paid in cash (現金)!",
                  id: "Tips penting: tagihan listrik/air di minimarket Taiwan biasanya dibayar tunai (現金)!",
                  vi: "Mẹo hay: đóng hóa đơn điện nước ở cửa hàng tiện lợi Đài Loan thường trả tiền mặt (現金)!",
                  tl: "Magandang tandaan: kadalasang cash (現金) ang bayad sa mga utility bill sa convenience store!"
                }
              }
            ]
          },
          {
            id: "str2_t4",
            mood: "happy",
            npc: {
              zh: "收您一千，找您一百一十塊！這是蓋好章的繳費收據，請收好喔。",
              pinyin: "Shōu nín yìqiān, zhǎo nín yìbǎi yīshí kuài! Zhè shì gàihǎo zhāng de jiǎofèi shōujù, qǐng shōuhǎo o.",
              en: "Received NT$1,000, here's NT$110 change! Here is your stamped payment receipt — please keep it safe.",
              id: "Terima 1.000, kembalian 110 NT! Ini bukti bayar berstempel, harap disimpan baik-baik.",
              vi: "Nhận 1.000, gửi lại 110 tệ! Đây là biên lai đã đóng dấu, xin giữ cẩn thận nhé.",
              tl: "Natanggap ang NT$1,000, ito ang NT$110 na sukli at ang may tatak na resibo ng bayad."
            },
            choices: [
              {
                correct: true,
                zh: "太方便了，謝謝您，辛苦了！",
                pinyin: "Tài fāngbiàn le, xièxie nín, xīnkǔ le!",
                en: "So convenient — thank you for your hard work!",
                id: "Praktis sekali, terima kasih atas kerja kerasnya!",
                vi: "Tiện lợi quá, cảm ơn bạn nhiều, vất vả rồi!",
                tl: "Sobrang dali — maraming salamat po sa inyong sipag!",
                feedback: {
                  en: "Parcel picked up and electricity bill paid — just like a Taiwan pro!",
                  id: "Paket diambil dan tagihan listrik lunas — lancar sekali!",
                  vi: "Lấy hàng và đóng tiền điện xong gọn — quá chuyên nghiệp!",
                  tl: "Nakuha ang parcel at bayad na ang kuryente — ang galing!"
                }
              }
            ]
          }
        ]
      },
      // --- Supermarket Chapter 3 (5 turns) ---
      {
        id: "store_coffee_snacks",
        characterId: "store_clerk",
        zhTitle: "點現煮咖啡與茶葉蛋",
        title: {
          en: "Chapter 3: Ordering Coffee & Tea Eggs",
          id: "Bab 3: Pesan Kopi & Telur Teh",
          vi: "Chương 3: Gọi Cà Phê & Trứng Trà",
          tl: "Kabanata 3: Pag-order ng Kape at Tea Eggs"
        },
        vocabIds: ["v_wutang", "v_chayedan", "v_duoshaoqian", "v_fapiao"],
        culturalTip: {
          en: "In Taiwan, you can customize sugar & ice at both coffee counters and bubble tea shops: 無糖 (no sugar), 微糖 (light sugar), 去冰 (no ice), 少冰 (less ice)!",
          id: "Di Taiwan Anda bisa atur gula & es di minimarket maupun toko boba: 無糖 (tanpa gula), 微糖 (sedikit gula), 去冰 (tanpa es), 少冰 (sedikit es)!",
          vi: "Ở Đài Loan bạn có thể chọn đường và đá: 無糖 (không đường), 微糖 (ít đường), 去冰 (không đá), 少冰 (ít đá)!",
          tl: "Sa Taiwan, puwedeng piliin ang tamis at yelo: 無糖 (walang asukal), 微糖 (kaunting asukal), 去冰 (walang yelo), 少冰 (kaunting yelo)!"
        },
        turns: [
          {
            id: "str3_t1",
            mood: "happy",
            npc: {
              zh: "早安，歡迎光臨！今天要來一杯現煮咖啡嗎？",
              pinyin: "Zǎo'ān, huānyíng guānglín! Jīntiān yào lái yì bēi xiànzhǔ kāfēi ma?",
              en: "Good morning, welcome! Would you like a freshly brewed coffee today?",
              id: "Selamat pagi, selamat datang! Mau pesan kopi seduh segar hari ini?",
              vi: "Chào buổi sáng, chào mừng quý khách! Hôm nay bạn muốn một ly cà phê pha máy không?",
              tl: "Magandang umaga, tuloy po! Gusto niyo po ba ng bagong timplang kape ngayon?"
            },
            choices: [
              {
                correct: true,
                zh: "早安！我要一杯大杯冰拿鐵，還要兩顆茶葉蛋。",
                pinyin: "Zǎo'ān! Wǒ yào yì bēi dàbēi bīng nátiě, hái yào liǎng kē cháyèdàn.",
                en: "Good morning! I'd like a large iced latte, and also two tea eggs.",
                id: "Selamat pagi! Saya mau es latte ukuran besar, dan dua butir telur teh.",
                vi: "Chào buổi sáng! Cho tôi một ly latte đá cỡ lớn và hai quả trứng trà.",
                tl: "Magandang umaga! Isang large iced latte po, at dalawang tea egg din.",
                feedback: {
                  en: "Classic Taiwan breakfast combo! 大杯 (large), 冰拿鐵 (iced latte), and 茶葉蛋 (tea eggs).",
                  id: "Menu sarapan khas Taiwan! 大杯 (besar), 冰拿鐵 (es latte), dan 茶葉蛋 (telur teh).",
                  vi: "Combo bữa sáng kinh điển Đài Loan! 大杯 (cỡ lớn), 冰拿鐵 (latte đá), 茶葉蛋 (trứng trà).",
                  tl: "Klasikong almusal sa Taiwan! 大杯 (large), 冰拿鐵 (iced latte), at 茶葉蛋 (tea egg)."
                }
              },
              {
                correct: false,
                zh: "請問從潭子車站去松竹站要搭哪一班車？",
                pinyin: "Qǐngwèn cóng Tánzi Chēzhàn qù Sōngzhú zhàn yào dā nǎ yì bān chē?",
                en: "Which train goes from Tanzi Station to Songzhu Station?",
                id: "Naik kereta mana dari Stasiun Tanzi ke Stasiun Songzhu?",
                vi: "Đi từ Ga Tanzi đến Ga Songzhu thì đi chuyến nào?",
                tl: "Aling tren ang sasakyan mula Tanzi Station papuntang Songzhu Station?",
                feedback: {
                  en: "You're ordering morning coffee & snacks! Ask for a large iced latte and two tea eggs.",
                  id: "Anda sedang pesan kopi & sarapan! Pesan es latte besar dan dua telur teh.",
                  vi: "Bạn đang gọi cà phê sáng! Hãy gọi latte đá cỡ lớn và hai quả trứng trà nhé.",
                  tl: "Umorder ka ng kape at meryenda! Hingin ang large iced latte at dalawang tea egg."
                }
              }
            ]
          },
          {
            id: "str3_t2",
            mood: "helpful",
            npc: {
              zh: "好的，大杯冰拿鐵一杯！請問甜度和冰塊要怎麼調整呢？",
              pinyin: "Hǎo de, dàbēi bīng nátiě yì bēi! Qǐngwèn tiándù hé bīngkuài yào zěnme tiáozhěng ne?",
              en: "Sure, one large iced latte! How would you like your sweetness and ice adjusted?",
              id: "Baik, satu es latte besar! Tingkat gula dan es batunya mau bagaimana?",
              vi: "Được ạ, một ly latte đá lớn! Bạn muốn chọn độ ngọt và lượng đá thế nào?",
              tl: "Sige po, isang large iced latte! Paano po ang gusto ninyong tamis at yelo?"
            },
            choices: [
              {
                correct: true,
                zh: "無糖少冰，謝謝！",
                pinyin: "Wútáng shǎobīng, xièxie!",
                en: "No sugar, less ice, thank you!",
                id: "Tanpa gula, sedikit es, terima kasih!",
                vi: "Không đường, ít đá, cảm ơn!",
                tl: "Walang asukal, kaunting yelo, salamat!",
                feedback: {
                  en: "You nailed Taiwan's most famous drink order! Works at every boba & coffee shop too.",
                  id: "Pesanan minuman paling terkenal di Taiwan! Bisa dipakai di semua kedai boba dan kopi.",
                  vi: "Câu gọi đồ uống nổi tiếng nhất Đài Loan! Dùng được ở mọi quán trà sữa và cà phê.",
                  tl: "Pinakasikat na order sa Taiwan! Magagamit din sa lahat ng milk tea shop."
                }
              },
              {
                correct: false,
                zh: "一天三次，飯後吃。",
                pinyin: "Yìtiān sāncì, fànhòu chī.",
                en: "Three times a day after meals.",
                id: "Tiga kali sehari setelah makan.",
                vi: "Ngày ba lần sau ăn.",
                tl: "Tatlong beses pagkatapos kumain.",
                feedback: {
                  en: "Haha, coffee isn't medicine! Tell Clerk A-Jie 無糖少冰 (no sugar, less ice).",
                  id: "Haha, kopi bukan obat! Katakan 無糖少冰 (tanpa gula, sedikit es).",
                  vi: "Haha, cà phê không phải thuốc đâu! Hãy nói 無糖少冰 (không đường ít đá).",
                  tl: "Haha, hindi gamot ang kape! Sabihing 無糖少冰 (walang asukal, kaunting yelo)."
                }
              }
            ]
          },
          {
            id: "str3_t3",
            mood: "helpful",
            npc: {
              zh: "沒問題，無糖少冰！對了，您自己有帶環保杯嗎？帶環保杯可以折五塊喔。",
              pinyin: "Méi wèntí, wútáng shǎobīng! Duìle, nín zìjǐ yǒu dài huánbǎobēi ma? Dài huánbǎobēi kěyǐ zhé wǔ kuài o.",
              en: "Got it, no sugar and less ice! By the way, do you have a reusable cup? Bringing one saves NT$5!",
              id: "Siap, tanpa gula sedikit es! Oh ya, bawa gelas tumbler sendiri? Ada diskon 5 NT loh.",
              vi: "Được ngay, không đường ít đá! Bạn có mang cốc cá nhân không? Mang cốc được giảm 5 tệ đó.",
              tl: "Sige po, walang asukal at kaunting yelo! May dala po ba kayong reusable cup? May NT$5 discount po!"
            },
            choices: [
              {
                correct: true,
                zh: "今天沒帶，下次我會帶！請問這樣總共多少錢？",
                pinyin: "Jīntiān méi dài, xiàcì wǒ huì dài! Qǐngwèn zhèyàng zǒnggòng duōshǎo qián?",
                en: "I didn't bring one today, I'll bring it next time! How much is the total?",
                id: "Hari ini tidak bawa, lain kali saya bawa! Totalnya berapa?",
                vi: "Hôm nay tôi không mang, lần sau sẽ mang! Xin hỏi tổng cộng bao nhiêu tiền?",
                tl: "Hindi po ako nakapagdala ngayon, sa susunod magdadala ako! Magkano po lahat?",
                feedback: {
                  en: "Tip: Every coffee & drink shop in Taiwan gives a NT$5 discount when you bring a tumbler (環保杯)!",
                  id: "Tips: Semua kedai kopi & minuman di Taiwan memberi diskon 5 NT jika membawa tumbler (環保杯)!",
                  vi: "Mẹo hay: Mọi tiệm cà phê & trà sữa ở Đài Loan đều giảm 5 tệ nếu mang bình cá nhân (環保杯)!",
                  tl: "Tip: May NT$5 discount sa lahat ng kapehan at milk tea shop sa Taiwan kapag may sariling tumbler (環保杯)!"
                }
              }
            ]
          },
          {
            id: "str3_t4",
            mood: "happy",
            npc: {
              zh: "大杯拿鐵五十五塊，加兩顆茶葉蛋二十六塊，總共八十一塊。咖啡現煮好囉，小心燙！",
              pinyin: "Dàbēi nátiě wǔshíwǔ kuài, jiā liǎng kē cháyèdàn èrshíliù kuài, zǒnggòng bāshíyī kuài. Kāfēi xiànzhǔ hǎo luo, xiǎoxīn tàng!",
              en: "Large latte NT$55 plus two tea eggs NT$26 — NT$81 total. Your fresh coffee is ready!",
              id: "Latte besar 55 NT plus dua telur teh 26 NT — total 81 NT. Kopi segar Anda sudah siap!",
              vi: "Latte lớn 55 tệ cộng hai trứng trà 26 tệ — tổng cộng 81 tệ. Cà phê của bạn xong rồi đây!",
              tl: "NT$55 ang large latte dagdag NT$26 sa dalawang tea egg — NT$81 lahat. Handa na ang kape mo!"
            },
            choices: [
              {
                correct: true,
                zh: "我刷悠遊卡，發票印出來就好，謝謝您！",
                pinyin: "Wǒ shuā Yōuyóukǎ, fāpiào yìn chūlái jiù hǎo, xièxie nín!",
                en: "I'll tap my EasyCard and just print the receipt — thank you!",
                id: "Saya pakai EasyCard dan cetak struknya saja, terima kasih!",
                vi: "Tôi quẹt EasyCard và in hóa đơn ra là được, cảm ơn bạn!",
                tl: "EasyCard po at i-print na lang ang resibo — salamat po!",
                feedback: {
                  en: "All 3 Supermarket & Convenience Store chapters complete! Enjoy your Taiwan coffee & tea eggs.",
                  id: "Semua 3 bab Supermarket & Minimarket selesai! Selamat menikmati kopi & telur teh Anda.",
                  vi: "Hoàn thành cả 3 chương Siêu Thị & Cửa Hàng Tiện Lợi! Chúc bạn ngon miệng.",
                  tl: "Tapos na lahat ng 3 kabanata sa Supermarket at Convenience Store!"
                }
              }
            ]
          }
        ]
      }
    ]
  }
];
