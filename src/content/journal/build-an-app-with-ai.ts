import type { Locale } from "@/i18n/routing";
import type { PostContent } from ".";

const firstMessage = "lên 1 vài ý tưởng cho tôi";
const feelingMessage =
  "cải thiện giao diện tham khảo các mạng xã hội (ý là muốn như đang dùng mxh), thêm các chức năng như thống kê, biểu đồ, tổng kết,... làm sao để người dùng biết được mình đang tốt lên hay xấu đi";

export const buildAnAppWithAi: Record<Locale, PostContent> = {
  vi: {
    title: "Nhờ AI làm ứng dụng: 5 điều tôi rút ra và câu lệnh mẫu",
    summary:
      "Kinh nghiệm từ lần tôi làm ứng dụng theo dõi thói quen gần như chỉ bằng cách nhắn tin với AI, kèm 5 câu lệnh bạn có thể sao chép và sửa lại cho việc của mình.",
    intro: [
      "Tôi làm ứng dụng Thói quen mỗi ngày gần như hoàn toàn bằng cách trao đổi với Claude. Bản đầu tiên có sau khoảng 12 phút, nhưng phần lớn những gì tôi học được đến từ các lần sửa sau đó.",
      "Dưới đây là năm điều tôi sẽ làm lại ở lần tới. Mỗi điều có một câu lệnh mẫu, bạn chỉ cần thay phần trong ngoặc vuông. Cách này dùng được với những trợ lý AI có thể viết mã và cho bạn bấm thử kết quả.",
    ],
    sections: [
      {
        title: "1. Chọn thứ bạn sẽ dùng hằng ngày",
        blocks: [
          "Tôi mở đầu bằng một câu rất ngắn:",
          { quote: firstMessage, lang: "vi" },
          "Claude đưa ra năm ý và khuyên tôi làm ứng dụng quản lý chi tiêu. Tôi chọn theo dõi thói quen vì biết mình sẽ dùng. Nhờ vậy, tôi tự thấy được chỗ nào khó chịu để sửa.",
          "Nếu bạn có quán hoặc cửa hàng, hãy bắt đầu từ một việc đang phải ghi tay hoặc làm đi làm lại mỗi ngày.",
          {
            prompt:
              "Tôi đang [bán đồ ăn tại quán nhỏ]. Mỗi ngày tôi mất nhiều thời gian cho [ghi đơn và cộng tiền cuối ngày]. Gợi ý 5 công cụ đơn giản có thể giúp tôi. Với mỗi ý, nói rõ nó bớt được việc gì và phần nào khó làm.",
          },
        ],
      },
      {
        title: "2. Xin bản bấm thử được trước",
        blocks: [
          "Bản đầu của tôi chỉ có ba trang: việc hôm nay, cân nặng và tổng kết tuần. Nó còn đơn giản, nhưng bấm vào là tôi biết ngay mình muốn đổi gì. Ngồi nghĩ cho đủ tính năng từ đầu khó hơn nhiều.",
          {
            prompt:
              "Làm [sổ ghi đơn cho quán ăn]. Bản đầu chỉ cần [ghi đơn, tính tiền, xem tổng trong ngày], dễ bấm trên điện thoại. Dùng dữ liệu mẫu. Làm xong cho tôi bản bấm thử được, rồi mới đề xuất tính năng tiếp theo.",
          },
          "Lúc còn thử, hãy dùng số liệu mẫu. Đừng đưa thông tin khách hàng hay doanh thu thật vào.",
        ],
      },
      {
        title: "3. Tả cảm giác bạn muốn có khi dùng",
        blocks: [
          "Bản đầu dùng được nhưng khô khan. Tôi không biết gọi tên từng thành phần giao diện, nên chỉ tả điều mình muốn:",
          { quote: feelingMessage, lang: "vi" },
          "Khoảng 20 phút sau, ứng dụng có bảng tin, bài đăng và trang cá nhân.",
          { image: "versions" },
          "Vế cuối của câu đó có ích nhất. Nhờ nó, trang Tiến bộ nói “Cậu đang tốt lên” trước, rồi mới đưa số liệu.",
          { image: "progress" },
          {
            prompt:
              "Làm lại giao diện để có cảm giác [quen thuộc như đang dùng mạng xã hội]. Vừa mở lên, người dùng phải biết ngay [hôm nay đang tốt hơn hay kém hơn hôm qua]. Giữ nguyên dữ liệu đã nhập.",
          },
        ],
      },
      {
        title: "4. Cho AI đóng vai người dùng để tìm lỗi",
        blocks: [
          "Tôi cho một phiên AI riêng dùng thử ứng dụng trong khoảng 9 tuần giả lập. Nó chấm 7/10 và nêu 9 lỗi. Sau đó tôi cho lặp lại bảy vòng kiểm thử, nhận xét và sửa. Theo ghi nhận của AI, riêng sáu vòng đầu đã sửa 81 lỗi.",
          "Có lỗi tôi khó tự thấy nếu chỉ bấm thử vài phút. Ví dụ, ứng dụng khen giảm cân cả khi người dùng đang buồn, hoặc mạng chậm có thể làm mất ảnh đang đăng.",
          {
            prompt:
              "Dùng thử như một [nhân viên mới của quán] trong [30 ngày]. Liệt kê lỗi và chỗ khó chịu, xếp từ nặng đến nhẹ. Sửa xong thì thử lại. Làm [3 vòng] rồi dừng, mỗi vòng lưu lại một bản chạy được.",
          },
          "Chạy nhiều vòng tốn lượt sử dụng. Có lúc tôi phải dừng gần hai tiếng để chờ, nên việc lưu lại sau mỗi vòng rất cần thiết.",
        ],
      },
      {
        title: "5. Nói rõ mục đích, đừng chỉ nói việc cần làm",
        blocks: [
          "Tôi muốn ứng dụng tự gửi lời nhắc lên màn hình khóa, nhưng chỉ nhắn ngắn gọn là cần nhắc nhở trên màn hình khóa. Claude đặt lời nhắc qua Google Lịch. Phần đó phải làm lại.",
          { image: "notification" },
          "Nếu tôi nói ngay từ đầu rằng mình muốn một ứng dụng điện thoại tự gửi thông báo, có lẽ đã tránh được việc này.",
          {
            prompt:
              "Tôi muốn [nhận lời nhắc trên màn hình khóa lúc 20:00] để [không quên chốt sổ cuối ngày]. Trước khi làm, hãy nói lại bạn hiểu yêu cầu này thế nào, có những cách nào và việc gì tôi phải tự làm.",
          },
        ],
      },
      {
        title: "Những việc vẫn cần bạn",
        blocks: [
          {
            list: [
              {
                title: "Thử trên máy thật.",
                body: "Máy ảo giúp tìm lỗi sớm, nhưng tôi vẫn cài ứng dụng lên một điện thoại Android phụ để tự kiểm tra.",
              },
              {
                title: "Kiểm tra những con số quan trọng.",
                body: "Nếu công cụ tính tiền hoặc tồn kho, hãy đối chiếu với cách làm cũ một thời gian trước khi tin hẳn vào nó.",
              },
              {
                title: "Quyết định điều gì đáng giữ.",
                body: "AI có thể thêm tính năng rất nhanh. Bạn là người biết tính năng nào thật sự được dùng.",
              },
            ],
          },
          "Ứng dụng của tôi vẫn đang thử nghiệm và chưa phát hành. Tôi cũng chưa dùng đủ lâu để nói nó giúp giữ thói quen tốt hơn hay không. Nhưng năm điều trên thì tôi sẽ mang sang dự án tiếp theo.",
        ],
      },
    ],
  },
  en: {
    title: "Building an app with AI: 5 lessons and the prompts to try",
    summary:
      "What I learned from making a habit tracker almost entirely by messaging an AI, with 5 prompts you can copy and adapt to your own work.",
    intro: [
      "I built Thói quen mỗi ngày, a daily habits app, almost entirely by talking to Claude. The first version took about 12 minutes, but most of what I learned came from the rounds of changes after that.",
      "Here are five things I will do again next time. Each comes with a sample prompt, so you only need to replace the parts in square brackets. They work with AI assistants that can write code and give you something to click through.",
    ],
    sections: [
      {
        title: "1. Pick something you will use every day",
        blocks: [
          "I started with a very short message, which means “give me a few ideas”:",
          { quote: firstMessage, lang: "vi" },
          "Claude offered five ideas and recommended an expense tracker. I chose habit tracking because I knew I would use it. That meant I could feel for myself which parts were annoying and needed fixing.",
          "If you run a shop or a small restaurant, start with something you write down by hand or repeat every day.",
          {
            prompt:
              "I [run a small food stall]. Every day I lose a lot of time on [writing down orders and adding up the day's sales]. Suggest 5 simple tools that could help. For each one, explain what work it removes and which part is hard to build.",
          },
        ],
      },
      {
        title: "2. Ask for a version you can click first",
        blocks: [
          "My first version had only three pages: today's tasks, weight and a weekly summary. It was basic, but once I could click through it, I knew what I wanted to change. Trying to think of every feature up front is much harder.",
          {
            prompt:
              "Build [an order book for a small restaurant]. The first version only needs to [record orders, calculate the bill and show the day's total], and it must be easy to tap on a phone. Use sample data. Give me a version I can click through before you suggest more features.",
          },
          "Use sample data while you are testing. Keep real customer details and sales figures out of it.",
        ],
      },
      {
        title: "3. Describe how it should feel to use",
        blocks: [
          "The first version worked but felt dry. I did not know the names of the interface parts, so I described what I wanted. In short, I asked for something that feels like a social network, with statistics and summaries that tell people whether they are getting better or worse:",
          { quote: feelingMessage, lang: "vi" },
          "About 20 minutes later, the app had a feed, posts and a profile page.",
          { image: "versions" },
          "The last part of that message helped the most. Because of it, the Progress page says “You're getting better” first and shows the numbers after.",
          { image: "progress" },
          {
            prompt:
              "Redesign the interface so it feels [as familiar as a social network]. As soon as people open it, they should know [whether today is going better or worse than yesterday]. Keep all the data already entered.",
          },
        ],
      },
      {
        title: "4. Have the AI play the user and look for problems",
        blocks: [
          "I had a separate AI session use the app through about 9 simulated weeks. It scored the app 7/10 and listed 9 problems. I then ran seven more rounds of testing, feedback and fixes. By the AI's own count, the first six rounds alone fixed 81 issues.",
          "Some of them would have been hard for me to notice in a few minutes of tapping around. The app praised weight loss even when the user was feeling down, for example, and a slow connection could lose a photo being posted.",
          {
            prompt:
              "Use this like [a new member of staff] would for [30 days]. List the bugs and annoyances from most to least serious. Fix them, then test again. Do [3 rounds] and stop, saving a working version after each round.",
          },
          "Many rounds use up your limits. At one point I had to wait almost two hours, so saving after every round really matters.",
        ],
      },
      {
        title: "5. Explain the purpose as well as the task",
        blocks: [
          "I wanted the app itself to send reminders to the lock screen, but my message only said I needed lock screen reminders. Claude set them up through Google Calendar, and that part had to be redone.",
          { image: "notification" },
          "Had I said from the start that I wanted a phone app that sends its own notifications, I could probably have avoided this.",
          {
            prompt:
              "I want to [get a lock screen reminder at 20:00] so that I [don't forget to close the day's books]. Before you build anything, tell me how you understand this request, what the options are and what I will have to do myself.",
          },
        ],
      },
      {
        title: "What still needs you",
        blocks: [
          {
            list: [
              {
                title: "Testing on a real device.",
                body: "An emulator helps find problems early, but I still installed the app on a secondary Android phone to check it myself.",
              },
              {
                title: "Checking the numbers that matter.",
                body: "If a tool handles money or stock, compare it with your old method for a while before you rely on it.",
              },
              {
                title: "Deciding what is worth keeping.",
                body: "AI can add features very quickly. You are the one who knows which of them actually get used.",
              },
            ],
          },
          "My app is still being tested and has not been released. I also haven't used it long enough to say whether it helps me keep better habits. These five lessons, though, are coming with me to the next project.",
        ],
      },
    ],
  },
};
