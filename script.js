// DỮ LIỆU CÂU HỎI (Tổng hợp toàn bộ từ tài liệu)
const questions = [
  // --- PHẦN 1: HTML & KIẾN THỨC WEB CƠ BẢN ---
  {
    text: "Câu 1. Thẻ HTML nào trong các thẻ sau đây không dựa vào ngữ nghĩa (semantic based)?",
    options: ["&lt;var&gt;", "&lt;kbd&gt;", "&lt;strike&gt;", "&lt;code&gt;"],
    correct: 2,
    explanation:
      "Thẻ &lt;strike&gt; chỉ mang tính chất trình bày (gạch ngang chữ) và đã bị loại bỏ trong HTML5, thay bằng &lt;s&gt; hoặc &lt;del&gt;.",
  },
  {
    text: "Câu 2. Đâu là thuộc tính của đối tượng &lt;iframe&gt;?",
    options: ["src", "href", "type", "link"],
    correct: 0,
    explanation:
      "Thuộc tính 'src' dùng để nhúng nguồn (đường dẫn) trang web khác vào trong iframe.",
  },
  {
    text: "Câu 3. Đâu KHÔNG phải là cách chính tắc sử dụng &lt;frame&gt;?",
    options: [
      "Cho nội dung chung",
      "Cho thể hiện mục lục trang web",
      "Cho dàn trang",
      "Cho nội dung HTML chứa rất ít siêu liên kết",
    ],
    correct: 2,
    explanation:
      "Hiện nay không ai dùng frame/iframe để dàn trang (layout) nữa, mà dùng CSS (Grid/Flexbox).",
  },
  {
    text: "Câu 4. placeholder có thể là thuộc tính của các đối tượng sau, NGOẠI TRỪ:",
    options: [
      "&lt;input&gt;",
      "&lt;option&gt;",
      "&lt;textarea&gt;",
      "&lt;datalist&gt;",
    ],
    correct: 1,
    explanation:
      "Placeholder chỉ dùng cho các thẻ nhập liệu văn bản như &lt;input&gt; và &lt;textarea&gt;, không dùng cho &lt;option&gt;.",
  },
  {
    text: "Câu 5. Khai báo nào sau đây là KHÔNG đúng cho thẻ &lt;hr&gt;?",
    options: [
      '&lt;hr width="75%"&gt;',
      '&lt;hr size="75%"&gt;',
      '&lt;hr widtd="75"&gt;',
      "&lt;hr&gt;",
    ],
    correct: 2,
    explanation: "Thuộc tính bị viết sai chính tả 'widtd' thay vì 'width'.",
  },
  {
    text: "Câu 6. Thẻ HTML nào trong các thẻ sau đây không dựa vào ngữ nghĩa (semantic based)? (Phần 2)",
    options: [
      "&lt;strong&gt;",
      "&lt;address&gt;",
      "&lt;citation&gt;",
      "&lt;em&gt;",
    ],
    correct: 2,
    explanation:
      "Không có thẻ &lt;citation&gt; trong HTML chuẩn (chỉ có thẻ &lt;cite&gt;).",
  },
  {
    text: "Câu 7. Quan hệ chứa (cha-con) của ba đối tượng &lt;p&gt;, &lt;article&gt;, và &lt;section&gt; thông thường là:",
    options: [
      "&lt;article&gt;&lt;p&gt;&lt;section&gt;&lt;/section&gt;&lt;/p&gt;&lt;/article&gt;",
      "&lt;article&gt;&lt;section&gt;&lt;p&gt;&lt;/p&gt;&lt;/section&gt;&lt;/article&gt;",
      "&lt;section&gt;&lt;article&gt;&lt;p&gt;&lt;/p&gt;&lt;/article&gt;&lt;/section&gt;",
      "&lt;section&gt;&lt;p&gt;&lt;article&gt;&lt;/article&gt;&lt;/p&gt;&lt;/section&gt;",
    ],
    correct: 2,
    explanation:
      "&lt;section&gt; -> &lt;article&gt; -> &lt;p&gt; là thứ tự phân cấp ngữ nghĩa chuẩn nhất.",
  },
  {
    text: "Câu 8. Liên kết nào sau đây mở trang page.htm ở cửa sổ mới?",
    options: [
      "&lt;a href='page.htm' target='_self'&gt;",
      "&lt;a href='page.htm' target='_top'&gt;",
      "&lt;a href='page.htm' target='_blank'&gt;",
      "&lt;a href='page.htm' target='_parent'&gt;",
    ],
    correct: 2,
    explanation:
      "Thuộc tính target='_blank' chỉ định trình duyệt mở link trong một tab/cửa sổ mới.",
  },
  {
    text: "Câu 9. Để có nhiều người tiếp cận và xem trang web, chiến lược nào sau đây KHÔNG nên được sử dụng?",
    options: [
      "Đăng ký trang web với nhiều mô-tơ tìm kiếm.",
      "Đợi cho đến khi một mô tơ tìm kiếm tìm thấy trang của bạn.",
      "Sao chép trang web thành nhiều trang, mỗi trang với một tên khác nhau.",
      "Có nhiều trang nổi tiếng chứa siêu liên kết trỏ đến trang của bạn.",
    ],
    correct: 2,
    explanation:
      "Việc duplicate content (sao chép trang web thành nhiều bản) sẽ bị các công cụ tìm kiếm phạt SEO.",
  },
  {
    text: "Câu 10. Mỗi yêu cầu (request) hoặc đáp ứng (response) HTTP có bao nhiêu dòng trắng (chỉ có ký tự xuống dòng)?",
    options: ["2", "4", "3", "1"],
    correct: 3,
    explanation:
      "Luôn có đúng 1 dòng trắng (blank line: \\r\\n\\r\\n) ngăn cách giữa HTTP Headers và HTTP Body.",
  },
  {
    text: "Câu 11. URL http://dantri.com.vn/su-kien/nghi-tet-duong-lich...htm là một ví dụ về:",
    options: [
      "URL có cấu trúc",
      "URL phi ngữ nghĩa",
      "URL phi cấu trúc",
      "URL ngữ nghĩa",
    ],
    correct: 3,
    explanation:
      "Dạng URL này thân thiện với người dùng và SEO, được gọi là URL ngữ nghĩa (Semantic URL/Friendly URL).",
  },
  {
    text: "Câu 12. Thuộc tính nào sau đây không hợp lệ cho cả đối tượng &lt;ol&gt; và &lt;li&gt;?",
    options: ["type", "begin", "start", "value"],
    correct: 1,
    explanation:
      "Thuộc tính đúng là 'start', không có thuộc tính 'begin' trong danh sách HTML.",
  },
  {
    text: "Câu 13. URL không cung cấp thông tin về:",
    options: [
      "nơi tìm thấy trang web",
      "tên tệp tương ứng với trang web",
      "khi nào tìm thấy trang web",
      "cách thức truy cập trang web",
    ],
    correct: 2,
    explanation:
      "URL (Uniform Resource Locator) là định vị tĩnh, không chứa mốc thời gian tìm thấy trang web.",
  },
  {
    text: "Câu 14. Kết nối HTTP liên tục (HTTP persistent connection) có nghĩa là:",
    options: [
      "Duy trì kết nối TCP trong suốt phiên làm việc.",
      "Gửi và nhận nhiều yêu cầu/đáp ứng HTTP trên cùng một kết nối TCP.",
      "Duy trì kết nối HTTP trong suốt phiên làm việc.",
      "Kết nối trình khách và trình phục vụ trong suốt thời gian làm việc.",
    ],
    correct: 1,
    explanation:
      "Đây là đặc trưng của Keep-Alive trong HTTP/1.1 (tái sử dụng kết nối TCP).",
  },
  {
    text: "Câu 15. Phát biểu nào sau đây KHÔNG chính xác về yêu cầu HTTP (HTTP request)?",
    options: [
      "Mỗi yêu cầu HTTP được gửi trong một kết nối TCP riêng.",
      "Mỗi yêu cầu HTTP được trả lời bằng một và chỉ một đáp ứng HTTP.",
      "Mỗi yêu cầu HTTP xác định một và chỉ một tài nguyên web.",
      "Mỗi yêu cầu HTTP sử dụng một phương thức HTTP.",
    ],
    correct: 0,
    explanation:
      "Nhờ có Persistent Connection, nhiều HTTP request có thể dùng chung 1 kết nối TCP.",
  },
  {
    text: "Câu 16. Những thành phần nào thuộc về bên phục vụ (server-side/backend)?",
    options: [
      "Hệ quản trị CSDL, Trình phục vụ web",
      "Trình duyệt web, HTML",
      "JavaScript, CSS",
      "Chỉ Trình phục vụ ứng dụng",
    ],
    correct: 0,
    explanation:
      "Backend bao gồm: Hệ quản trị CSDL, Trình phục vụ ứng dụng (App Server), và Trình phục vụ web (Web Server).",
  },
  {
    text: "Câu 17. Đâu không phải là thuộc tính của đối tượng &lt;select&gt;?",
    options: ["size", "multiple", "option", "name"],
    correct: 2,
    explanation:
      "option là một thẻ con (thẻ HTML riêng biệt), không phải là thuộc tính (attribute) của thẻ &lt;select&gt;.",
  },
  {
    text: "Câu 18. Khi nginx được sử dụng như một proxy, nó đóng vai trò:",
    options: ["forward proxy", "remote proxy", "local proxy", "reverse proxy"],
    correct: 3,
    explanation:
      "Nginx đứng trước web server để nhận request từ client và phân tải vào trong thì gọi là Reverse Proxy.",
  },
  {
    text: "Câu 19. Trong khai báo các đối tượng tài liệu bằng thẻ HTML, điều gì không ảnh hưởng đến kết quả khai báo?",
    options: [
      "Thứ tự trước sau giữa thẻ mở và thẻ đóng.",
      "Thứ tự khai báo các thẻ.",
      "Thứ tự trước sau giữa < và >.",
      "Thứ tự khai báo các thuộc tính.",
    ],
    correct: 3,
    explanation:
      "Thứ tự khai báo các thuộc tính (attributes) bên trong một thẻ mở HTML không làm thay đổi ý nghĩa của thẻ đó.",
  },
  {
    text: "Câu 20. Thuộc tính nào của &lt;input&gt; xác định một trường dữ liệu không được để trắng?",
    options: ["empty", "validate", "required", "placeholder"],
    correct: 2,
    explanation:
      "Thuộc tính 'required' bắt buộc người dùng phải nhập dữ liệu trước khi submit form.",
  },
  {
    text: "Câu 21. Thuộc tính nào của &lt;form&gt; cho biết phương thức HTTP được sử dụng để đệ trình dữ liệu?",
    options: ["onsubmit", "method", "action", "target"],
    correct: 1,
    explanation:
      "Thuộc tính 'method' (nhận giá trị GET hoặc POST) xác định phương thức truyền dữ liệu.",
  },
  {
    text: "Câu 22. Phương pháp phổ biến nhất trong gán định danh cho ứng dụng web (Virtual Host) là:",
    options: [
      "theo cổng (port-based)",
      "theo bí danh (alias-based)",
      "theo tên (name-based)",
      "theo IP (IP-based)",
    ],
    correct: 2,
    explanation:
      "Name-based virtual hosting (định danh theo tên miền) là phương pháp phổ biến nhất để host nhiều website trên cùng 1 IP.",
  },
  {
    text: "Câu 23. Đối tượng nào được khai báo ngầm định cùng với khai báo bảng &lt;table&gt;?",
    options: [
      "&lt;tbody&gt;",
      "&lt;colgroup&gt;",
      "&lt;caption&gt;",
      "&lt;thead&gt;",
    ],
    correct: 0,
    explanation:
      "Trình duyệt tự động thêm thẻ &lt;tbody&gt; bọc các thẻ &lt;tr&gt; nếu bạn không viết nó ra.",
  },
  {
    text: "Câu 24. Trình duyệt web là một:",
    options: [
      "trình trình diễn (presenter)",
      "trình thông dịch (interpreter)",
      "trình biên dịch (compiler)",
      "trình phân tích (parser)",
    ],
    correct: 1,
    explanation:
      "Trình duyệt web chứa các engine để thông dịch (interpret) HTML, CSS và JavaScript thành giao diện.",
  },
  {
    text: "Câu 25. Ai là người phát minh ra World Wide Web?",
    options: ["Vinton Gray Cerf", "Tim Berners-Lee", "Bob Kahn", "Alan Turing"],
    correct: 1,
    explanation:
      "Tim Berners-Lee là người đã sáng lập ra World Wide Web (WWW) vào năm 1989.",
  },
  {
    text: "Câu 26. Trong tài liệu HTML, đâu là vị trí chuẩn cho việc bao hàm CSS ngoài (&lt;link&gt;)?",
    options: [
      "Phần đầu (head)",
      "Cuối của tài liệu HTML",
      "Phần thân (body)",
      "Trong thẻ &lt;style&gt;",
    ],
    correct: 0,
    explanation:
      "Thẻ &lt;link&gt; dùng để nhúng file CSS ngoài luôn được đặt trong thẻ &lt;head&gt;.",
  },
  {
    text: "Câu 27. Khai báo nào sau đây hợp lệ?",
    options: [
      "&lt;head&gt;&lt;meta&gt;&lt;/meta&gt;&lt;/head&gt;&lt;body&gt;&lt;meta&gt;&lt;/meta&gt;&lt;/body&gt;",
      "&lt;meta&gt;&lt;/meta&gt;&lt;head&gt;&lt;/head&gt;&lt;body&gt;&lt;/body&gt;",
      "&lt;head&gt;&lt;/head&gt;&lt;body&gt;&lt;/body&gt;&lt;meta&gt;&lt;/meta&gt;",
      "&lt;head&gt;&lt;meta&gt;&lt;/meta&gt;&lt;/head&gt;",
    ],
    correct: 3,
    explanation: "Thẻ &lt;meta&gt; luôn phải nằm bên trong thẻ &lt;head&gt;.",
  },
  {
    text: "Câu 28. Đối tượng nào có kiểu hiển thị theo khối (block) theo mặc định?",
    options: ["&lt;span&gt;", "&lt;div&gt;", "&lt;a&gt;", "&lt;strong&gt;"],
    correct: 1,
    explanation:
      "&lt;div&gt; là thẻ block-level mặc định, chiếm toàn bộ chiều rộng có sẵn.",
  },
  {
    text: "Câu 29. Kiểu MINE có trong đáp ứng HTTP có tác dụng:",
    options: [
      "giúp cho trình duyệt lựa chọn ứng dụng xử lý phù hợp.",
      "giúp lưu trữ thông tin.",
      "giúp biến đổi nội dung.",
      "giúp trình phục vụ định dạng gói tin phù hợp.",
    ],
    correct: 3,
    explanation:
      "MIME type (ví dụ: text/html, application/json) cho trình duyệt biết cách xử lý và định dạng dữ liệu nhận được.",
  },
  {
    text: "Câu 30. Lực chọn mệnh đề để có phát biểu nào chính xác về việc gửi dữ liệu qua URL?",
    options: [
      "Chỉ có thể bằng GET hoặc POST.",
      "Chỉ có thể bằng phương thức GET.",
      "Chỉ có thể bằng phương thức POST.",
      "Bằng bất kỳ phương thức HTTP nào.",
    ],
    correct: 3,
    explanation:
      "Query string có thể được đính kèm vào URL trong hầu hết các phương thức HTTP (GET, POST, PUT, DELETE...).",
  },

  // --- PHẦN 2: CSS (Cascading Style Sheets) ---
  {
    text: "Câu 31. Thuộc tính CSS nào được sử dụng để đặt màu chữ?",
    options: ["color", "fgcolor", "bgcolor", "text-color"],
    correct: 0,
    explanation: "Trong CSS, thuộc tính 'color' dùng để đổi màu cho văn bản.",
  },
  {
    text: "Câu 32. Khi sử dụng thuộc tính padding, có thể sử dụng giá trị âm không?",
    options: ["Có", "Không"],
    correct: 1,
    explanation:
      "Chỉ margin mới được dùng giá trị âm. Padding không nhận giá trị âm.",
  },
  {
    text: "Câu 33. Với CSS, lựa chọn đối tượng có class='test' như thế nào?",
    options: [".test", "test", "*test", "#test"],
    correct: 0,
    explanation: "Bộ chọn lớp (Class selector) bắt đầu bằng dấu chấm (.).",
  },
  {
    text: 'Câu 34. "input" là một bộ chọn CSS theo:',
    options: ["lớp", "thuộc tính", "phần tử", "định danh"],
    correct: 2,
    explanation:
      "Bộ chọn trực tiếp bằng tên thẻ HTML (như input, p, div) gọi là bộ chọn phần tử (Element selector).",
  },
  {
    text: "Câu 35. Với CSS, lựa chọn tất cả các đối tượng &lt;p&gt; nằm trong đối tượng &lt;div&gt; như thế nào?",
    options: ["div-p", "div p", "div+p", "div.p"],
    correct: 1,
    explanation:
      "Cú pháp 'A B' (có khoảng trắng) là Descendant selector, chọn mọi B nằm trong A.",
  },
  {
    text: "Câu 36. Sass và Less là những ví dụ về:",
    options: [
      "thư viện tiền xử lý CSS",
      "thư viện HTML5 và CSS3",
      "thư viện CSS",
      "thư viện phân tích CSS",
    ],
    correct: 0,
    explanation:
      "Sass và Less là các công cụ CSS Preprocessor (Bộ tiền xử lý CSS).",
  },
  {
    text: "Câu 37. Khai báo nào sau đây đúng khi bao hàm CSS ngoài?",
    options: [
      "&lt;stylesheet&gt;mystyle.css&lt;/stylesheet&gt;",
      '&lt;link rel="stylesheet" type="text/css" href="mystyle.css"&gt;',
      '&lt;style src="mystyle.css"&gt;',
      '&lt;link href="mystyle.css" type="stylesheet"&gt;',
    ],
    correct: 1,
    explanation:
      "Dùng thẻ &lt;link&gt; với các thuộc tính rel='stylesheet' và href để trỏ tới file.",
  },
  {
    text: "Câu 38. Tính cụ thể (Specificity) của bộ chọn 'ul#nav li.active a:first-child' là:",
    options: [
      "&lt;0, 1, 3, 2&gt;",
      "&lt;0, 1, 2, 3&gt;",
      "&lt;0, 2, 1, 3&gt;",
      "&lt;0, 2, 3, 1&gt;",
    ],
    correct: 1,
    explanation:
      "Gồm: 1 ID (#nav), 2 Class/Pseudo-class (.active, :first-child), 3 Element (ul, li, a) -> Vector là &lt;0, 1, 2, 3&gt;.",
  },
  {
    text: "Câu 39. Đặt màu nền cho tất cả các đối tượng &lt;h1&gt; như thế nào?",
    options: [
      "all.h1 {background-color:#FFFFFF;}",
      "h1.all {background-color:#FFFFFF;}",
      "h1 {background-color:#FFFFFF;}",
      "h1:all {background-color:#FFFFFF;}",
    ],
    correct: 2,
    explanation:
      "Sử dụng bộ chọn phần tử trực tiếp: h1 { background-color: #FFFFFF; }",
  },
  {
    text: "Câu 40. Đặt tất cả các đối tượng &lt;p&gt; có chữ in đậm như thế nào?",
    options: [
      '&lt;p style="text-size:bold;"&gt;',
      "p {text-size:bold;}",
      "p {font-weight:bold;}",
      '&lt;p style="font-size:bold;"&gt;',
    ],
    correct: 2,
    explanation:
      "Thuộc tính chuẩn của CSS để in đậm văn bản là font-weight: bold;",
  },
  {
    text: "Câu 41. Thuộc tính nào sau đây đặt đệm trên cho đối tượng tài liệu?",
    options: ["paddingtop", "top", "padding Top", "padding-top"],
    correct: 3,
    explanation: "Cú pháp CSS chuẩn có dấu gạch ngang: padding-top.",
  },
  {
    text: "Câu 42. Thuộc tính CSS nào cho biết một đối tượng tài liệu có thể được hiển thị che/trước đối tượng khác?",
    options: ["x-index", "z-index", "h-index", "y-index"],
    correct: 1,
    explanation:
      "z-index kiểm soát thứ tự xếp chồng (stacking order) của các phần tử theo trục Z.",
  },
  {
    text: "Câu 43. Thuộc tính CSS nào được sử dụng để đặt cỡ chữ?",
    options: ["font-style", "text-style", "font-size", "text-size"],
    correct: 2,
    explanation: "font-size được dùng để điều chỉnh độ lớn của font chữ.",
  },
  {
    text: "Câu 44. Theo mô hình RGB, phát biểu nào KHÔNG đúng?",
    options: [
      "FF0000 biểu diễn màu hồng.",
      "FFFF00 biểu diễn màu vàng.",
      "000000 biểu diễn màu đen.",
      "FFFFFF biểu diễn màu trắng.",
    ],
    correct: 0,
    explanation: "#FF0000 là màu Đỏ (Red) thuần, không phải màu hồng.",
  },
  {
    text: "Câu 45. CSS nào sau đây làm cho đối tượng được hiển thị thấp hơn so với các đối tượng khác trong cùng dòng?",
    options: [
      "display:inline; position:relative; top:10px;",
      "display:inline; position:relative; bottom: 10px;",
      "display:block; position:relative; top:10px;",
      "display:block; position:relative; bottom:10px;",
    ],
    correct: 0,
    explanation:
      "position: relative và top: 10px sẽ đẩy phần tử dịch xuống dưới 10px so với vị trí gốc trên cùng một dòng.",
  },

  // --- PHẦN 3: JAVASCRIPT & DOM ---
  {
    text: "Câu 46. Làm cách nào để gọi một hàm 'myFunction()' trong JavaScript?",
    options: [
      "myFunction();",
      "call function myFunction();",
      "new myFunction();",
      "call myFunction();",
    ],
    correct: 0,
    explanation: "Cú pháp chuẩn để thực thi một hàm là tenHam().",
  },
  {
    text: "Câu 47. Liên kết giữa dãy các đối tượng nguyên mẫu trong JavaScript được gọi là:",
    options: [
      "Dây nguyên mẫu",
      "Lớp nguyên mẫu",
      "Ngăn xếp nguyên mẫu",
      "Chuỗi nguyên mẫu",
    ],
    correct: 3,
    explanation: "Thuật ngữ chính xác là Prototype Chain (Chuỗi nguyên mẫu).",
  },
  {
    text: "Câu 48. Để kiểm tra biến “a” không phải là 'null', sử dụng câu lệnh nào sau đây chặt chẽ nhất?",
    options: ["if(a!null)", "if(a!==null)", "if(!a)", "if(a!=null)"],
    correct: 1,
    explanation:
      "Toán tử '!==' (strict inequality) kiểm tra cả giá trị và kiểu dữ liệu, là cách an toàn nhất trong JS.",
  },
  {
    text: "Câu 49. Sự kiện onclick xảy ra khi nào?",
    options: [
      "Khi một đối tượng trên giao diện có tâm điểm",
      "Khi người dùng kích chuột vào một đối tượng trên giao diện",
      "Khi người dùng di chuột qua một đối tượng",
      "Khi đối tượng mất tâm điểm",
    ],
    correct: 1,
    explanation: "Sự kiện 'onclick' được kích hoạt khi người dùng click chuột.",
  },
  {
    text: "Câu 50. Phương thức nào sau đây của đối tượng window được sử dụng để hiển thị một thông báo?",
    options: ["promt()", "message()", "alert()", "showMassage()"],
    correct: 2,
    explanation:
      "window.alert() hoặc alert() được dùng để hiện hộp thoại thông báo pop-up.",
  },
  {
    text: 'Câu 51. Cho biết kết quả trả về của biểu thức: 1 == "1"?',
    options: ["false", "1", "0", "true"],
    correct: 3,
    explanation:
      "Toán tử == thực hiện ép kiểu tự động (type coercion), nên JS coi số 1 bằng chuỗi '1'.",
  },
  {
    text: "Câu 52. Gốc của cây BOM (Browser Object Model) là đối tượng nào?",
    options: ["document", "body", "window", "html"],
    correct: 2,
    explanation:
      "window là đối tượng toàn cục (global object) và là gốc của hệ thống BOM trong trình duyệt.",
  },
  {
    text: "Câu 53. Giá trị của biến a bằng bao nhiêu sau khi chạy đoạn mã: <code>var a=3; var b=2; var c=a; a=b=c=1;</code>",
    options: ["3", "1", "true", "false"],
    correct: 1,
    explanation:
      "Phép gán liên hoàn a=b=c=1 thực thi từ phải sang trái. Tất cả các biến đều nhận giá trị 1.",
  },
  {
    text: "Câu 54. Phát biểu nào sau đây KHÔNG chính xác về JavaScript?",
    options: [
      "JavaScript là tập con của Java.",
      "Có thể sử dụng JS để thay đổi nội dung trang web.",
      "Mã JS thường được chèn vào trang HTML.",
      "JS hỗ trợ lập trình hướng đối tượng.",
    ],
    correct: 0,
    explanation:
      "JavaScript và Java là 2 ngôn ngữ hoàn toàn độc lập, JS không phải là tập con của Java.",
  },
  {
    text: "Câu 55. Đoạn mã sau in ra console nội dung gì?<br><code>var Employee = { firstname: 'Mohammed', lastname: 'Haddad' };<br>delete Employee.firstname;<br>console.log(Employee.firstname);</code>",
    options: ["Mohammed", "null", "undefined", "ReferenceError"],
    correct: 2,
    explanation:
      "Toán tử 'delete' đã xóa thuộc tính firstname. Truy cập một thuộc tính không tồn tại sẽ trả về 'undefined'.",
  },
  {
    text: 'Câu 56. Câu lệnh JavaScript nào là đúng để thay đổi nội dung của &lt;p id="demo"&gt;?',
    options: [
      'document.getElementById("demo").innerHTML = "JavaScripts";',
      '#demo.innerHTML = "JavaScripts";',
      'document.getElementByName("p").innerHTML = "JavaScripts";',
      'document.getElement("p").innerHTML = "JavaScripts";',
    ],
    correct: 0,
    explanation:
      "Sử dụng getElementById để chọn phần tử theo ID và innerHTML để thay đổi nội dung bên trong.",
  },
  {
    text: "Câu 57. Trong JavaScript, hàm parseFloat() dùng để làm gì?",
    options: [
      "Chuyển một chuỗi thành số thực.",
      "Chuyển một số thực thành số nguyên.",
      "Chuyển một chuỗi thành số nguyên.",
      "Chuyển một số nguyên thành số thực.",
    ],
    correct: 0,
    explanation:
      "parseFloat() phân tích cú pháp của một chuỗi và trả về một số thực (floating point number).",
  },
  {
    text: "Câu 58. Câu lệnh nào bao hàm script từ bên ngoài có tên là “my.js”?",
    options: [
      '&lt;script link="my.js"&gt;&lt;/script&gt;',
      '&lt;script src="my.js"&gt;&lt;/script&gt;',
      '&lt;script href="my.js"&gt;&lt;/script&gt;',
      '&lt;script rel="my.js"&gt;&lt;/script&gt;',
    ],
    correct: 1,
    explanation:
      "Thẻ &lt;script&gt; sử dụng thuộc tính 'src' (source) để trỏ đến đường dẫn tệp JS bên ngoài.",
  },
  {
    text: "Câu 59. Sự kiện onchange xảy ra khi nào?",
    options: [
      "Khi giá trị của một đối tượng thay đổi.",
      "Khi một đối tượng trên giao diện có tâm điểm.",
      "Khi vị trí hiển thị thay đổi.",
      "Khi đối tượng mất tâm điểm.",
    ],
    correct: 0,
    explanation:
      "onchange kích hoạt khi giá trị (value) của thẻ input/select/textarea bị thay đổi và người dùng click ra ngoài.",
  },
  {
    text: "Câu 60. Các thuộc tính localStorage và sessionStorage thuộc về đối tượng nào?",
    options: ["window", "DOM", "Element", "Hash"],
    correct: 0,
    explanation:
      "Web Storage API (localStorage, sessionStorage) là các thuộc tính thuộc đối tượng window.",
  },
  {
    text: "Câu 61. Phương thức nào chuyển đổi giá trị số thành chuỗi? <code>var a = 123;</code>",
    options: [
      "var s = a.convert();",
      "var s = a.stringValue();",
      "var s = a.toString();",
      "var s = a.value();",
    ],
    correct: 2,
    explanation:
      "Phương thức toString() là cách chuẩn trong JS để ép kiểu/chuyển đổi bất kỳ đối tượng nào thành chuỗi.",
  },
  {
    text: "Câu 62. Câu lệnh nào sau đây thực hiện tải lại (refresh) trang web?",
    options: [
      "page.refresh",
      "location.reload",
      "window.refresh",
      "window.reload",
    ],
    correct: 1,
    explanation:
      "Đối tượng location cung cấp phương thức reload() để tải lại trang hiện tại.",
  },
  {
    text: "Câu 63. Lệnh prompt trong JavaScript để làm gì?",
    options: [
      "Hiện một thông báo dạng OK",
      "Hiện một dòng nhắc nhập dữ liệu",
      "Hiện một thông báo dạng Yes, No",
      "Hiện một thông báo dạng OK, Retry, Cancel",
    ],
    correct: 1,
    explanation:
      "prompt() hiển thị một hộp thoại yêu cầu người dùng nhập một văn bản.",
  },
  {
    text: "Câu 64. Kết quả của đoạn mã JavaScript sau là gì?<br><code>var x = 0; do {console.log(x);} while (x > 0);</code>",
    options: ["0", "null", "Không có kết quả.", "1"],
    correct: 0,
    explanation:
      "Vòng lặp do...while luôn thực thi khối lệnh ít nhất 1 lần trước khi kiểm tra điều kiện. Do đó nó in ra 0, sau đó dừng vì 0 > 0 là false.",
  },
  {
    text: "Câu 65. Thấy gì với đoạn mã sau đây? <code>var count = [1,,3];</code>",
    options: [
      "Có ngoại lệ phát sinh",
      "count là mảng có 2 phần tử",
      "count[1] có giá trị là 'undefined'",
      "Có lỗi phát sinh",
    ],
    correct: 2,
    explanation:
      "Đây là Sparse Array. Vị trí ở giữa bị bỏ trống sẽ tự động nhận giá trị là 'undefined'.",
  },
  {
    text: "Câu 66. Thẻ HTML nào trong các thẻ sau đây không dựa vào ngữ nghĩa (semantic based)",
    options: ["&lt;var&gt;", "&lt;kbd&gt;", "&lt;strike&gt;", "&lt;code&gt;"],
    correct: 2,
    explanation:
      "Thẻ &lt;strike&gt; dùng để gạch ngang chữ, mang tính trình bày chứ không mang ý nghĩa nội dung như các thẻ khác.",
  },
  {
    text: "Câu 67. Làm cách nào để gọi một hàm &quot;myFunction()&quot; trong JavaScript ?",
    options: [
      "myFunction();",
      "call function myFunction();",
      "new myFunction();",
      "call myFunction();",
    ],
    correct: 0,
    explanation:
      "Cú pháp để thực thi một hàm trong JavaScript là tên hàm đi kèm cặp ngoặc đơn.",
  },
  {
    text: "Câu 68. Thuộc tính CSS nào được sử dụng để đặt màu chữ?",
    options: ["color", "fgcolor", "bgcolor", "text-color"],
    correct: 0,
    explanation:
      "Trong CSS, 'color' là thuộc tính dùng để thay đổi màu sắc của văn bản.",
  },
  {
    text: "Câu 69. Khi sử dụng thuộc tính padding, có thể sử dụng giá trị âm không?",
    options: ["Có", "Không"],
    correct: 1,
    explanation:
      "Padding (vùng đệm) không cho phép giá trị âm. Chỉ có margin (lề) mới có thể nhận giá trị âm.",
  },
  {
    text: "Câu 70. Liên kết giữa dãy các đối tượng nguyên mẫu được gọi là",
    options: [
      "Dây nguyên mẫu",
      "Lớp nguyên mẫu",
      "Ngăn xếp nguyên mẫu",
      "Chuỗi nguyên mẫu",
    ],
    correct: 3,
    explanation:
      "Đây là cơ chế 'Prototype Chain' giúp các đối tượng JavaScript kế thừa thuộc tính và phương thức từ nhau.",
  },
  {
    text: "Câu 71. Khai báo nào sau đây hợp lệ?",
    options: [
      "&lt;body&gt;&lt;style&gt;&lt;/style&gt;&lt;/body&gt;",
      "&lt;head&gt;&lt;/head&gt;&lt;body&gt;&lt;/body&gt;&lt;style&gt;&lt;/style&gt;",
      "&lt;head&gt;&lt;style&gt;&lt;/style&gt;&lt;style&gt;&lt;/style&gt;&lt;/head&gt;",
      "&lt;head&gt;&lt;/head&gt;&lt;style&gt;&lt;/style&gt;&lt;body&gt;&lt;/body&gt;",
    ],
    correct: 2,
    explanation:
      "Vị trí chuẩn của thẻ &lt;style&gt; là nằm bên trong thẻ &lt;head&gt;.",
  },
  {
    text: "Câu 72. Đâu là thuộc tính của đối tượng &lt;iframe&gt;",
    options: ["src", "href", "type", "link"],
    correct: 0,
    explanation:
      "Thuộc tính 'src' xác định đường dẫn đến trang web sẽ được hiển thị bên trong iframe.",
  },
  {
    text: "Câu 73. Để kiểm tra biến “a” không phải là &quot;null&quot;, sử dụng câu lệnh nào sau đây?",
    options: ["f(a!null)", "if(a!==null)", "if (la)", "if(a!=null)"],
    correct: 1,
    explanation:
      "Toán tử !== (so sánh chặt chẽ) kiểm tra xem a có khác null về cả giá trị và kiểu dữ liệu hay không.",
  },
  {
    text: "Câu 74. Sự kiện onclick xảy ra khi nào?",
    options: [
      "Khi một đối tượng trên giao diện có tâm điểm",
      "Khi người dùng kích chuột vào một đối tượng trên giao diện",
      "Khi người dùng di chuột qua một đối tượng trên giao diện",
      "Khi một đối tượng trên giao diện mất tâm điểm",
    ],
    correct: 1,
    explanation:
      "Sự kiện onclick được kích hoạt ngay khi người dùng nhấn chuột vào một phần tử.",
  },
  {
    text: "Câu 75. Đoạn mã nào sau đây thực hiện cập nhật nội dung của đối tượng timestamp khi người dùng kích chuột vào nó?",
    options: [
      "timestamp.onLoad function() { this.innerHTML = new Date().toString(); }",
      "timestamp.onclick = function () { this.innerHTML = new Date().toString(); }",
      "timestamp.onclick = function() { innerHTML = new Date().toString(); }",
      "timestamp.onload = function() { this.innerHTML = new Date().toString(); }",
    ],
    correct: 1,
    explanation:
      "Sử dụng callback function gán cho thuộc tính onclick của phần tử để xử lý sự kiện click.",
  },
  {
    text: "Câu 76. Phương thức nào sau đây của đối tượng window được sử dụng để hiển thị một thông báo?",
    options: ["promt()", "message()", "alert()", "showMassage()"],
    correct: 2,
    explanation:
      "alert() là hàm phổ biến nhất để hiện một hộp thoại thông báo đơn giản cho người dùng.",
  },
  {
    text: "Câu 77. Đâu KHÔNG phải là cách chính tắc sử dụng &lt;frame&gt;?",
    options: [
      "Cho nội dung chung",
      "Cho thế hiện mục lục trang web",
      "Cho dàn trang",
      "Cho nội dung HTML chứa rất ít siêu liên kết.",
    ],
    correct: 2,
    explanation:
      "Việc sử dụng frame để thiết kế bố cục (dàn trang) đã lỗi thời, hiện nay CSS Flexbox/Grid được sử dụng thay thế.",
  },
  {
    text: "Câu 78. Kết quả in ra console của đoạn mã sau là gì?<br>function getVowels (str) {<br>var m = str.match(/[aeiou]/gi);<br>if (m === null) {<br>return 0;<br>}<br>return m.length;<br>}<br>console.log(getVowels('sky'));",
    options: ["0", "3", "5", "7"],
    correct: 0,
    explanation:
      "Chuỗi 'sky' không chứa bất kỳ nguyên âm nào (a, e, i, o, u), nên hàm match trả về null và hàm trả về 0.",
  },
  {
    text: "Câu 79. placeholder có thể là thuộc tính của các đối tượng sau, NGOẠI TRỪ",
    options: ["&lt;input&gt;", "&lt;option&gt;", "&lt;textarea&gt;"],
    correct: 1,
    explanation:
      "Thẻ &lt;option&gt; không hỗ trợ placeholder, nó chỉ hiển thị văn bản cố định bên trong danh sổ xuống.",
  },
  {
    text: "Câu 80. Cho khai báo HTML như sau:<br>&lt;div class=&quot;a&quot;&gt;ABC&lt;/div&gt;<br>&lt;div class=&quot;a&quot;&gt;DEF&lt;/div&gt;<br>&lt;div&gt;GHI&lt;/div&gt;<br>Trình diễn các đối tượng HTML trên giao diện của trình duyệt có dạng như sau:<br>GHI DEFABC<br>Các ký tự được hiển thị trên cùng một dòng. &quot;GHI&quot; hiển thị bên trái cửa sổ trong khi &quot;DEFABC&quot; hiển thị bên phải cửa sổ.<br>Khai báo CSS bảng định dạng &quot;.a&quot; có nội dung là:",
    options: [
      ".a {float:left;}",
      ".a {position:relative; right:0px;}",
      ".a {float:right;}",
      ".a {position:relative; left:0px;}",
    ],
    correct: 2,
    explanation:
      "Thuộc tính float:right đẩy các phần tử có class 'a' sang lề phải.",
  },
  {
    text: "Câu 81. Với CSS, lựa chọn đối tượng có class=&quot;test&quot; như thế nào?",
    options: [".test", "test", "*test", "#test"],
    correct: 0,
    explanation:
      "Trong CSS, dấu chấm (.) được dùng để đại diện cho bộ chọn theo lớp (class).",
  },
  {
    text: "Câu 82. Cho khai báo sau đây:<br>var text = &quot;testing: 1, 2, 3&quot;;<br>var pattern = /\\d+/g;<br>Đề kiểm tra text khớp với pattern hay không, thực hiện câu lệnh nào sau đây?",
    options: ["text.test(pattern)", "pattern.test(text)"],
    correct: 1,
    explanation:
      "Phương thức test() nằm trong đối tượng RegExp (biểu thức chính quy) chứ không phải chuỗi.",
  },
  {
    text: "Câu 83. Để đưa ra một thông báo, sử dụng JavaScript chúng ta có thể",
    options: [
      "Cả ba phương án C, B, D",
      'Gọi phương thức window.alert("Nội dung thông báo").',
      "Đặt thuộc tính innerHTML của một ô thuộc một bảng là nội dung thông báo.",
      "Đặt thuộc tính innerHTML của một span là nội dung thông báo.",
    ],
    correct: 0,
    explanation:
      "Cả 3 cách đều giúp truyền đạt thông tin cho người dùng bằng cách popup hoặc thay đổi giao diện.",
  },
  {
    text: "Câu 84. Giá trị của biến a bằng bao nhiêu sau khi chạy đoạn mã sau:<br>var a = 3;<br>var b = 2;<br>var c = a;<br>a=b=c=1;",
    options: ["3", "1", "true", "false"],
    correct: 1,
    explanation:
      "Đây là phép gán chuỗi (chaining assignment), giá trị cuối cùng được gán cho tất cả các biến là 1.",
  },
  {
    text: "Câu 85. Khai báo nào sau đây không đúng",
    options: [
      '&lt;hr width="75%"&gt;',
      '&lt;hr size="75%"&gt;',
      '&lt;hr widtd="75"&gt;',
      "&lt;hr&gt;",
    ],
    correct: 2,
    explanation: "Thuộc tính đúng là 'width', không phải 'widtd'.",
  },
  {
    text: "Câu 86. Đâu không phải là con trỏ sự kiện của đối tượng DOM?",
    options: ["ondemand", "onclick", "onmouseout", "onmouseover"],
    correct: 0,
    explanation:
      "Không có sự kiện chuẩn nào tên là 'ondemand' trong mô hình DOM của trình duyệt.",
  },
  {
    text: "Câu 87. Đoạn mã sau đây in ra console nội dung gì?<br>var Employee = {<br>firstname: &quot;Mohammed&quot;,<br>lastname: &quot;Haddad&quot;<br>}<br>delete Employee.firstname;<br>console.log(Employee.firstname);",
    options: ["Mohammed", "null", "undefined", "ReferenceError"],
    correct: 2,
    explanation:
      "Sau khi xóa một thuộc tính, nếu truy cập vào nó sẽ nhận được giá trị undefined.",
  },
  {
    text: "Câu 88. Thẻ HTML nào trong các thẻ sau đây không dựa vào ngữ nghĩa (semantic based)",
    options: [
      "&lt;strong&gt;",
      "&lt;address&gt;",
      "&lt;citation&gt;",
      "&lt;em&gt;",
    ],
    correct: 2,
    explanation:
      "HTML không có thẻ &lt;citation&gt;, thẻ đúng để chú thích nguồn dẫn là &lt;cite&gt;.",
  },
  {
    text: "Câu 89. Đoạn mã HTML sau đã khai báo bao nhiêu đối tượng tài liệu?<br>&lt;h1&gt;HTML&lt;/h1&gt;<br>&lt;p&gt;HTML là ngôn ngữ lập trình được sử dụng để tạo lập các trang web&lt;/p&gt;",
    options: ["5", "3", "2", "4"],
    correct: 2,
    explanation: "Có 2 thẻ HTML chính tạo ra 2 node tài liệu là h1 và p.",
  },
  {
    text: "Câu 90. Cho trang web có nội dung như sau:<br>&lt;!DOCTYPE html&gt;&lt;html&gt;&lt;head&gt;<br>&lt;style type=&quot;text/css&quot;&gt;<br>div a {color:red;}<br>&lt;/style&gt;<br>&lt;/head&gt;&lt;body&gt;<br>&lt;h1&gt;Welcome&lt;/h1&gt;<br>&lt;a href=&quot;#link1&quot;&gt;Link 1&lt;/a&gt;<br>&lt;div&gt;<br>&lt;a href=&quot;#link2&quot;&gt;Link 2&lt;/a&gt;<br>&lt;/div&gt;<br>&lt;span&gt;<br>&lt;a href=&quot;#link3&quot;&gt;Link 3&lt;/a&gt;<br>&lt;/span&gt;<br>&lt;a href=&quot;#link4&quot;&gt;Link 4&lt;/a&gt;<br>&lt;/body&gt;&lt;/html&gt;<br>Có bao nhiêu liên kết được hiển thị với chữ màu đỏ?",
    options: ["0", "2", "3", "1"],
    correct: 3,
    explanation:
      "Chỉ có Link 2 nằm bên trong thẻ div nên sẽ chịu ảnh hưởng bởi bộ chọn 'div a'.",
  },
  {
    text: "Câu 91. Cho trang web có nội dung như sau (Cùng câu hỏi trên nhưng đáp án khác):",
    options: ["0", "1", "2", "3"],
    correct: 1,
    explanation:
      "Dựa vào bộ chọn CSS 'div a', nó chọn tất cả các thẻ a là con cháu của div. Ở đây chỉ có Link 2 thỏa mãn.",
  },
  {
    text: "Câu 92. Để có nhiều người tiếp cận và xem trang web, chiến lược nào sau đây KHÔNG nên được sử dụng?",
    options: [
      "Đăng ký trang web với nhiều mô-tơ tìm kiếm.",
      "Đợi cho đến khi một mô tơ tìm kiếm tìm thấy trang của bạn.",
      "Sao chép trang web thành nhiều trang, mỗi trang với một tên khác nhau.",
      "Có nhiều trang nổi tiếng chứa siêu liên kết trỏ đến trang của bạn.",
    ],
    correct: 2,
    explanation:
      "Việc tạo nhiều trang trùng lặp nội dung (duplicate content) bị coi là kỹ thuật SEO bẩn và có thể bị các công cụ tìm kiếm loại trừ.",
  },
  {
    text: "Câu 93. CSS nào sau đây làm cho đối tượng được hiển thị thấp hơn so với các đối tượng khác trong cùng dòng?",
    options: [
      "display:inline; position:relative; top:10px;",
      "display:inline; position:relative; bottom: 10px;",
      "display:block; position:relative; top:10px;",
      "display:block; position:relative; bottom: 10px;",
    ],
    correct: 0,
    explanation:
      "Sử dụng position:relative và dịch chuyển bằng 'top' sẽ đẩy phần tử xuống dưới so với vị trí gốc.",
  },
  {
    text: "Câu 94. Thuộc tính CSS nào sau đây xác định đường viền cho cả bốn phía của đối tượng tài liệu?",
    options: ["allborbers", "padding", "border", "margin"],
    correct: 2,
    explanation:
      "Thuộc tính 'border' là cách ngắn gọn để thiết lập đường viền cho cả 4 cạnh của một phần tử.",
  },
  {
    text: "Câu 95. Mỗi yêu cầu (request) hoặc đáp ứng (response) HTTP có bao nhiêu dòng trắng (chỉ có ký tự xuống dòng)?",
    options: ["2", "4", "3", "1"],
    correct: 3,
    explanation:
      "Định dạng HTTP yêu cầu đúng 1 dòng trống đơn độc để ngăn cách phần Headers và phần Body.",
  },
  {
    text: "Câu 96. Giả sử trang web có đối tượng &lt;div id=&quot;answerbox&quot;&gt;. Để thêm một đoạn văn có nội dung “Hello” vào đối tượng &lt;div&gt; ở trên, đoạn mã JavaScript nào sau đây là tốt nhất?",
    options: [
      'var d = document.getElementById("answerbox"); d.appendChild("&lt;p&gt;Hello&lt;/p&gt;");',
      'var d = document.getElementById("answerbox"); d.innerHTML += "&lt;p&gt;Hello&lt;/p&gt;";',
      'var t = document.createTextNode("Hello"); var p = document.createElement("p"); d = document.getElementById("answerbox"); p.appendChild(t); d.appendChild(p);',
      'answerbox.innerHTML += "&lt;p&gt;Hello&lt;/p&gt;";',
    ],
    correct: 2,
    explanation:
      "Tạo các node con bằng createElement và appendChild là cách chính thống và an toàn nhất để thao tác với DOM.",
  },
  {
    text: "Câu 97. Gốc của cây BOM là đối tượng nào?",
    options: ["document", "body", "window", "html"],
    correct: 2,
    explanation:
      "Đối tượng window là đối tượng cao nhất trong mô hình Browser Object Model.",
  },
  {
    text: "Câu 98. URL http://dantri.com.vn/su-kien/nghi-tet...htm là một ví dụ về",
    options: [
      "URL có cấu trúc",
      "URL phi ngữ nghĩa",
      "URL phi cấu trúc",
      "URL ngữ nghĩa",
    ],
    correct: 3,
    explanation:
      "URL có tên gọi gợi nhớ nội dung trang web được gọi là URL ngữ nghĩa.",
  },
  {
    text: "Câu 99. Thuộc tính nào được sử dụng để truy cập nút con đầu tiên của nút tdoc",
    options: [
      "tdoc.child[0]",
      "tdoc.firstChild",
      "tdoc.child0",
      "tdoc.child(0)",
    ],
    correct: 1,
    explanation:
      "firstChild là thuộc tính của Node để truy cập trực tiếp nút con đầu tiên.",
  },
  {
    text: "Câu 100. Phát biểu nào sau đây KHÔNG chính xác",
    options: [
      "JavaScript là ngôn ngữ phụ trợ cho HTML trong việc tạo lập trang web.",
      "JavaScript cơ bản giống C trừ cách khai báo biến và định nghĩa hàm.",
      "Có thể tạo ra các trang web chỉ sử dụng JavaScript, không cần HTML.",
      "Nhiều lớp đối tượng được định nghĩa sẵn bởi javascript phục vụ cho mục đích quản trị nội dung trang web.",
    ],
    correct: 2,
    explanation:
      "Trình duyệt cần ít nhất một cấu trúc HTML tối thiểu (Document) để Javascript có thể chạy và tương tác.",
  },
  {
    text: "Câu 101. Đoạn mã JavaScript sau đây làm gì với đối tượng &lt;ul id=&quot;mylist&quot;&gt;?<br>for (var i = items.length-2; i &gt;= 0; i--) { list.removeChild(items[i]); list.appendChild(items[i]); }",
    options: [
      "Sắp xếp các &lt;li&gt; theo chiều tăng dần.",
      "Đào ngược thứ tự các đối tượng &lt;li&gt;.",
      "Sắp xếp các &lt;li&gt; theo chiều giảm dần.",
      "Không thay đổi gì trên &lt;ul&gt;.",
    ],
    correct: 1,
    explanation:
      "Bằng cách lấy từng phần tử từ dưới lên và append ra sau cùng, thứ tự của mảng sẽ bị đảo ngược.",
  },
  {
    text: "Câu 102. Thuộc tính nào sau đây không hợp lệ cho cả đối tượng &lt;ol&gt; và &lt;li&gt;",
    options: ["type", "begin", "start", "value"],
    correct: 1,
    explanation:
      "HTML hỗ trợ 'start' và 'value' cho danh sách, không có thuộc tính nào tên là 'begin'.",
  },
  {
    text: "Câu 103. URL không cung cấp thông tin về",
    options: [
      "nơi tìm thấy trang web",
      "tên tệp tương ứng với trang web",
      "khi nào tìm thấy trang web",
      "cách thức truy cập trang web",
    ],
    correct: 2,
    explanation:
      "URL chỉ chứa các thông tin định vị tài nguyên, không chứa metadata về thời gian hoạt động của trang.",
  },
  {
    text: "Câu 104. Kết nối HTTP liên tục (HTTP persistent connection) có nghĩa là",
    options: [
      "Duy trì kết nối TCP trong suốt phiên làm việc.",
      "Gửi và nhận nhiều yêu cầu/đáp ứng HTTP trên cùng một kết nối TCP.",
      "Duy trì kết nối HTTP trong suốt phiên làm việc.",
      "Kết nối trình khách và trình phục vụ trong suốt thời gian làm việc.",
    ],
    correct: 1,
    explanation:
      "Tính năng Keep-alive giúp duy trì TCP connection để phục vụ nhiều HTTP requests, giúp tăng hiệu năng.",
  },
  {
    text: "Câu 105. &quot;input&quot; là một bộ chọn CSS theo",
    options: ["lớp", "thuộc tính", "phần tử", "định danh"],
    correct: 2,
    explanation:
      "Bộ chọn trực tiếp vào tên thẻ HTML (như input, div, hr) được gọi là bộ chọn phần tử.",
  },
  {
    text: "Câu 106. Với CSS, lựa chọn tất cả các đối tượng &lt;p&gt; nằm trong đối tượng &lt;div&gt; như thế nào?",
    options: ["div-p", "div p", "div+p", "div.p"],
    correct: 1,
    explanation:
      "Khoảng trắng giữa các bộ chọn biểu thị quan hệ cha-con/cháu (Descendant combinator).",
  },
  {
    text: "Câu 107. Phát biểu nào sau đây KHÔNG chính xác về yêu cầu HTTP (HTTP request)?",
    options: [
      "Mỗi yêu cầu HTTP được gửi trong một kết nối TCP riêng.",
      "Mỗi yêu cầu HTTP được trả lời bằng một và chỉ một đáp ứng HTTP (HTTP response).",
      "Mỗi yêu cầu HTTP xác định một và chỉ một tài nguyên web (web resource).",
      "Mỗi yêu cầu HTTP sử dụng một và chỉ một phương thức HTTP (HTTP method/verb).",
    ],
    correct: 0,
    explanation:
      "Với HTTP Persistent Connection, nhiều yêu cầu HTTP có thể được gửi qua cùng một kết nối TCP.",
  },
  {
    text: "Câu 108. Sass và Less là những ví dụ về",
    options: [
      "thư viện tiền xử lý CSS",
      "thư viện HTML5 và CSS3",
      "thư viện CSS",
      "thư viện phân tích CSS",
    ],
    correct: 0,
    explanation:
      "Đây là các công cụ biên dịch mã nguồn tiền xử lý thành mã CSS chuẩn.",
  },
  {
    text: "Câu 109. Khai báo nào sau đây đúng khi bao hàm CSS ngoài",
    options: [
      "&lt;stylesheet&gt;mystyle.css&lt;/stylesheet&gt;",
      '&lt;link rel="stylesheet" type="text/css" href="mystyle.css"&gt;',
      '&lt;style src="mystyle.css"&gt;',
    ],
    correct: 1,
    explanation:
      "Thẻ &lt;link&gt; là cách duy nhất để nhúng một tệp CSS tách biệt từ bên ngoài.",
  },
  {
    text: "Câu 110. Phát biểu nào sau đây đúng nhất?",
    options: [
      "Trang web bao gồm văn bản, hình ảnh và liên kết đến trang khác được định dạng và quản lý bởi các thẻ HTML. JavaScript được dùng để xử lý các sự kiện trên web.",
      "Trang web bao gồm văn bản, hình ảnh, liên kết và các điều khiển khác được định dạng và quản lý bởi các thẻ HTML. JavaScript được dùng để truy cập các điều khiển.",
      "Trang web bao gồm một tập các điều khiển nhập liệu và hiển thị dữ liệu. JavaScript được dùng để quản lý các đối tượng đó.",
      "Trang web bao gồm một tập các đối tượng tài liệu. JavaScript được dùng để quản lý các đối tượng đó.",
    ],
    correct: 0,
    explanation:
      "Trang web thực chất là sự kết hợp giữa nội dung (văn bản/ảnh), cấu trúc (HTML) và các hành vi tương tác (Javascript).",
  },
  {
    text: "Câu 111. Khai báo nào sau đây hợp lệ?",
    options: [
      "&lt;link&gt;&lt;link/&gt;&lt;head&gt;&lt;/head&gt;&lt;body&gt;&lt;/body&gt;",
      "&lt;head&gt;&lt;link&gt;&lt;/link&gt;&lt;/head&gt;&lt;body&gt;&lt;link&gt;&lt;/link&gt;&lt;/body&gt;",
      "&lt;head&gt;&lt;/head&gt;&lt;body&gt;&lt;/body&gt;&lt;link&gt;&lt;link/&gt;",
    ],
    correct: 1,
    explanation:
      "Thẻ &lt;link&gt; thường nằm trong head, nhưng cũng có thể xuất hiện trong body (không khuyến khích) để nạp tài nguyên theo luồng.",
  },
  {
    text: "Câu 112. Khai báo nào sau đây hợp lệ?",
    options: [
      "&lt;optgroup&gt;&lt;option&gt;&lt;select&gt;&lt;/select&gt;&lt;/option&gt;&lt;/optgroup&gt;",
      "&lt;select&gt;&lt;option&gt;&lt;optgroup&gt;&lt;/optgroup&gt;&lt;/option&gt;&lt;/select&gt;",
      "&lt;optgroup&gt;&lt;select&gt;&lt;option&gt;&lt;/option&gt;&lt;/select&gt;&lt;/optgroup&gt;",
      "&lt;select&gt;&lt;optgroup&gt;&lt;option&gt;&lt;/option&gt;&lt;/optgroup&gt;&lt;/select&gt;",
    ],
    correct: 3,
    explanation:
      "Thứ tự bao bọc chuẩn là: &lt;select&gt; chứa &lt;optgroup&gt; chứa &lt;option&gt;.",
  },
  {
    text: "Câu 113. Khai báo nào để tạo ra một ô check",
    options: [
      "&lt;checkbox&gt;",
      "&lt;check&gt;",
      '&lt;input type="checkbox"&gt;',
      '&lt;input type="check"&gt;',
    ],
    correct: 2,
    explanation: "Trong HTML, checkbox là một kiểu (type) của thẻ input.",
  },
  {
    text: "Câu 114. Dùng cách nào để biết được trình duyệt nào đang được sử dụng ở phía client?",
    options: [
      "navigator.appName",
      "client.navName",
      "client.name",
      "browser.name",
    ],
    correct: 0,
    explanation:
      "Đối tượng navigator chứa toàn bộ thông tin về trình duyệt mà người dùng đang truy cập.",
  },
  {
    text: "Câu 115. Phát biểu nào sau đây đúng",
    options: [
      "Không thể chèn hình ảnh và bảng",
      "Không thể dùng bảng (&lt;table&gt;) để tạo trang web",
      "Bảng (&lt;table&gt;) có thể lồng nhau",
      "Không thể dùng thuộc tính br để thay đổi kích thước các cột",
    ],
    correct: 2,
    explanation:
      "HTML cho phép bạn đặt một bảng hoàn chỉnh bên trong ô (&lt;td&gt;) của một bảng khác.",
  },
  {
    text: "Câu 116. Đối tượng nhân &lt;label&gt; trong trang web sau đây được trình diễn với chữ màu gì?",
    options: ["Tím", "Đỏ", "Xanh", "Vàng"],
    correct: 0,
    explanation:
      "Theo tính chất Specificity của CSS, bộ chọn class (label.note) có ưu tiên cao nhất, bất kể vị trí khai báo file.",
  },
  {
    text: "Câu 117. Phát biểu nào sau đây chính xác về &lt;input type='password'&gt;?",
    options: [
      "Chỉ có thể dùng phương thức POST",
      "Cung cấp một ô nhập được gán mặt nạ nhưng không thực sự đảm bảo an ninh bảo mật.",
      "Không thể đặt độ dài tối đa",
      "Đảm bảo tuyệt đối an ninh",
    ],
    correct: 1,
    explanation:
      "Password type chỉ che ký tự trên màn hình chứ không hề mã hóa dữ liệu khi gửi qua mạng.",
  },
  {
    text: "Câu 118. Cho vòng lặp for (mask1; i &lt; list.length; mask2)... kết quả in ra Item 1, 2, 3 thì mask1 là gì?",
    options: ["var i = 1", "var i = 0"],
    correct: 1,
    explanation:
      "Mảng trong JS bắt đầu từ chỉ số 0, nên cần khởi tạo vòng lặp i = 0 để lấy được Item 1.",
  },
  {
    text: "Câu 119. Đoạn mã: function tail (o) { for (; o.next; o o.next); } có làm việc không?",
    options: [
      "Có, làm việc tốt",
      "Không, chỉ dùng số trong for",
      "Không, phát sinh lỗi tại thời gian chạy (syntax error)",
      "Không, không thực hiện vòng lặp",
    ],
    correct: 2,
    explanation:
      "Thiếu toán tử gán (o = o.next) dẫn đến lỗi cú pháp không thể thực thi được.",
  },
  {
    text: "Câu 120. Sự kiện onload xảy ra khi nào?",
    options: [
      "Khi bắt đầu chạy một chương trình",
      "Khi người dùng di chuyển chuột",
      "Khi trang web được tải về và dựng xong",
      "Khi kết thúc một chương trình",
    ],
    correct: 2,
    explanation:
      "onload được kích hoạt sau khi toàn bộ tài nguyên (HTML, ảnh, script) đã được nạp xong.",
  },
  {
    text: "Câu 121. Trong cấu trúc URL scheme://host.../path thành phần path đóng vai trò gì?",
    options: [
      "Định danh tài nguyên bên trong ứng dụng web.",
      "Xác định đường dẫn đến tệp tài nguyên.",
      "Xác định địa chỉ lưu tài nguyên.",
      "Nhận diện tài nguyên.",
    ],
    correct: 1,
    explanation:
      "Path đại diện cho đường dẫn logic (hoặc vật lý) dẫn tới một tệp tin cụ thể trên máy chủ.",
  },
  {
    text: "Câu 122. Đặt CSS như thế nào để danh sách không thứ tự hiển thị với hình vuông?",
    options: [
      "list-style: square;",
      "list-style-type: square;",
      "list-type: square;",
      "list: square;",
    ],
    correct: 1,
    explanation:
      "list-style-type là thuộc tính cụ thể dùng để chỉ định biểu tượng trang trí của danh sách.",
  },
  {
    text: "Câu 123. Đặt tất cả các đối tượng &lt;p&gt; có chữ in đậm như thế nào?",
    options: [
      '&lt;p style="text-size:bold;"&gt;',
      "p {text-size:bold;}",
      "p {font-weight:bold;}",
      '&lt;p style="font-size:bold;"&gt;',
    ],
    correct: 2,
    explanation:
      "font-weight là thuộc tính kiểm soát độ dày mỏng (đậm nhạt) của phông chữ.",
  },
  {
    text: "Câu 124. Thuộc tính nào sau đây đặt đệm trên cho đối tượng tài liệu?",
    options: ["paddingtop", "top", "padding Top", "padding-top"],
    correct: 3,
    explanation:
      "Trong CSS, các thuộc tính đa từ luôn được ngăn cách bởi dấu gạch ngang (-) và viết thường.",
  },
  {
    text: "Câu 125. Đoạn mã function printArray(a) { ... do { console.log(a[i]); } while (++i &lt; len); } cho kết quả?",
    options: [
      "In các số từ cuối trở về đầu",
      'In ra "Empty Array"',
      "In các số trong mảng từ đầu đến cuối",
      "In ra 0",
    ],
    correct: 2,
    explanation:
      "Vòng lặp đi từ i=0 tăng dần đến khi chạm chiều dài mảng, thực hiện in các phần tử theo thứ tự.",
  },
  {
    text: "Câu 126. Sử dụng CSS để in đậm văn bản như thế nào?",
    options: ["style:bold;", "font:bold;", "font-weight:bold;", "text:bold;"],
    correct: 2,
    explanation:
      "Tương tự câu trước, font-weight: bold là cú pháp chuẩn trong CSS để làm chữ đậm.",
  },
  {
    text: "Câu 127. Phát biểu nào sau đây KHÔNG chính xác?",
    options: [
      "JavaScript là tập con của Java.",
      "Có thể sử dụng JavaScript để thay đổi nội dung trang web.",
      "Mã JavaScript thường được chèn vào trang HTML",
      "JavaScript hỗ trợ lập trình hướng đối tượng.",
    ],
    correct: 0,
    explanation:
      "Java (Oracle) và JavaScript (Netscape) là hai ngôn ngữ lập trình độc lập, không có quan hệ huyết thống.",
  },
  {
    text: "Câu 128. Khai báo nào sau đây đúng để tạo nút submit?",
    options: [
      '&lt;INPUT TYPE = "submit" VALUE = "reset"&gt;',
      '&lt;INPUT TYPE = "reset" TEXT = "clear"&gt;',
      '&lt;INPUT TYPE= "submit" VALUES = "reset, submit"&gt;',
      '&lt;INPUT TEXT = "submit" VALUE = "reset"&gt;',
    ],
    correct: 0,
    explanation:
      "Thẻ input có type='submit' sẽ tạo ra nút gửi form, và thuộc tính value sẽ là chữ hiển thị trên nút.",
  },
  {
    text: 'Câu 129. Trong đoạn mã var book = { author: { firstname: "David" } }; firstname là gì?',
    options: [
      "Đối tượng",
      "Giá trị thuộc tính",
      "Tên thuộc tính",
      "Thuộc tính",
    ],
    correct: 2,
    explanation:
      "firstname là tên gọi (key) dùng để truy cập vào giá trị 'David' bên trong đối tượng author.",
  },
  {
    text: "Câu 130. Cho CSS div &gt; a {color:red;}, cấu trúc: &lt;div&gt; &lt;a href&gt;...&lt;/a&gt; &lt;span&gt;&lt;a&gt;...&lt;/a&gt;&lt;/span&gt; &lt;/div&gt; có bao nhiêu link đỏ?",
    options: ["1", "2", "4", "3"],
    correct: 1,
    explanation:
      "Bộ chọn '&gt;' chỉ chọn con trực tiếp (child). Link bên trong thẻ span là cháu (descendant) nên không bị ảnh hưởng.",
  },
  {
    text: "Câu 131. Truy cập website thấy URL chứa tiếng Việt có dấu. Phát biểu nào chính xác?",
    options: [
      "Ký tự tiếng Việt được phép mặc định",
      "Ký tự có dấu nhìn thấy chỉ là trình diễn bên ngoài (đã được URL Encode).",
      "Tất cả ký tự tiếng Việt được phép",
      "Một số ký tự tiếng Việt được phép",
    ],
    correct: 1,
    explanation:
      "Trình duyệt tự động mã hóa (URL encode) các ký tự đặc biệt như tiếng Việt thành dạng %xx để server hiểu.",
  },
  {
    text: "Câu 132. Proxy được sử dụng với mục đích cân bằng tải là",
    options: [
      "intermediate proxy",
      "reverse proxy",
      "forward proxy",
      "cache proxy",
    ],
    correct: 1,
    explanation:
      "Reverse Proxy đứng trước server để phân phối tải (load balancing) cho nhiều máy chủ bên trong.",
  },
  {
    text: "Câu 133. Sass và Less là những ví dụ về",
    options: [
      "thư viện phân tích CSS",
      "thư viện CSS",
      "thư viện HTML5 và CSS3",
      "thư viện tiền xử lý CSS",
    ],
    correct: 3,
    explanation:
      "Dùng để viết CSS thông minh hơn với biến, hàm, sau đó biên dịch ra CSS thuần.",
  },
  {
    text: "Câu 134. Trình duyệt web là một",
    options: [
      "trình trình diễn (presenter)",
      "trình thông dịch (interpreter)",
      "trình biên dịch (compiler)",
      "trình phân tích (parser)",
    ],
    correct: 1,
    explanation:
      "Trình duyệt đọc và thông dịch từng dòng mã HTML/JS sang giao diện hiển thị cho người dùng.",
  },
  {
    text: "Câu 135. Ai là người phát minh ra World Wide Web?",
    options: ["Vinton Gray Cerf", "Tim Berners-Lee", "Bob Kahn", "Alan Turing"],
    correct: 1,
    explanation: 'Tim Berners-Lee là "cha đẻ" của mạng toàn cầu WWW.',
  },
  {
    text: "Câu 136. Các thuộc tính localStorage và sessionStorage thuộc về đối tượng nào?",
    options: ["window", "DOM", "Element", "Hash"],
    correct: 0,
    explanation:
      "Hệ thống lưu trữ trình duyệt (Web Storage) nằm trong cây phân cấp của đối tượng window.",
  },
  {
    text: "Câu 137. Vị trí chính tắc nhất của thẻ &lt;style&gt; là:",
    options: [
      "&lt;head&gt;...&lt;/head&gt;",
      "&lt;body&gt;...&lt;/body&gt;",
      "Sau thẻ đóng &lt;/html&gt;",
      "Trước thẻ mở &lt;html&gt;",
    ],
    correct: 0,
    explanation:
      "Khai báo CSS nên nằm trong head để trình duyệt tải và áp dụng phong cách trước khi vẽ giao diện.",
  },
  {
    text: "Câu 138. Đâu không phải là giá trị cho thuộc tính align của đối tượng &lt;td&gt;?",
    options: ["center", "top", "tall", "bottom"],
    correct: 2,
    explanation:
      "Không có giá trị 'tall' trong CSS hay HTML attributes cho căn chỉnh.",
  },
  {
    text: "Câu 139. Đoạn mã list.insertBefore(items[i], items[i+2]) lặp lại làm gì?",
    options: [
      "Sắp xếp tăng dần",
      "Sắp xếp giảm dần",
      "Đảo ngược thứ tự",
      "Không thay đổi gì trên &lt;ul&gt;.",
    ],
    correct: 3,
    explanation:
      "Phép toán dịch chuyển này sau một chu kỳ lặp lại đúng vị trí ban đầu của các phần tử.",
  },
  {
    text: "Câu 140. span { border: 1px solid red; outline: green dotted thick; } thể hiện gì?",
    options: [
      "Viền đỏ, Outline xanh dày nét chấm.",
      "Viền đỏ mỏng, Outline xanh dày.",
      "Viền đỏ trong, Outline xanh ngoài.",
      "Viền đỏ dày, Outline xanh mỏng.",
    ],
    correct: 0,
    explanation:
      "border là đường viền trực tiếp, outline là đường bao bên ngoài border.",
  },
  {
    text: "Câu 141. Bộ chọn class 'test' được viết là?",
    options: [".test", "test", "*test", "#test"],
    correct: 0,
    explanation:
      "Dấu chấm (.) biểu diễn cho selector chọn theo thuộc tính class.",
  },
  {
    text: "Câu 142. Khai báo thẻ meta hợp lệ là:",
    options: ["Dưới head", "Trên head", "Trong body", "Trong head"],
    correct: 3,
    explanation:
      "Thẻ meta cung cấp siêu dữ liệu cho trang web, bắt buộc phải nằm trong phần head.",
  },
  {
    text: "Câu 143. display:inline; position:relative; top:10px; làm đối tượng:",
    options: [
      "Dịch lên trên",
      "Dịch sang trái",
      "Dịch xuống dưới",
      "Không đổi",
    ],
    correct: 2,
    explanation:
      "position: relative dịch chuyển phần tử tính từ vị trí gốc của nó.",
  },
  {
    text: "Câu 144. Câu lệnh đúng để đổi nội dung element có id='demo' là?",
    options: [
      'document.getElementById("demo").innerHTML = ...',
      "document.getElementByName...",
      "document.getElement...",
      "demo.text = ...",
    ],
    correct: 0,
    explanation:
      "Sử dụng innerHTML để gán lại xâu ký tự đại diện cho mã HTML bên trong phần tử.",
  },
  {
    text: "Câu 145. Đoạn mã insertBefore(items[i], last.nextSibling) làm gì?",
    options: ["Tăng dần", "Giảm dần", "Không đổi", "Đảo ngược thứ tự"],
    correct: 3,
    explanation:
      "Đẩy lần lượt các phần tử lên trên cùng hoặc ra sau cùng sẽ làm thay đổi ngược lại trật tự ban đầu.",
  },
  {
    text: "Câu 146. Path trong URL đóng vai trò gì?",
    options: [
      "Định danh tài nguyên",
      "Gửi dữ liệu",
      "Phân trang",
      "Lưu bookmark",
    ],
    correct: 0,
    explanation:
      "Path là định danh logic dẫn đến tài nguyên hoặc route xử lý trên server.",
  },
  {
    text: "Câu 147. Đoạn mã swap các phần tử mảng items[i] = items[len-1-i] làm gì?",
    options: [
      "Tăng dần",
      "Không thay đổi gì giao diện",
      "Giảm dần",
      "Đảo ngược",
    ],
    correct: 1,
    explanation:
      "Đoạn mã chỉ thao tác trên mảng chứa tham chiếu, không gọi các hàm DOM để cập nhật lại giao diện thực tế.",
  },
  {
    text: "Câu 148. removeItem và appendChild trong vòng lặp ngược làm gì?",
    options: ["Đảo ngược", "Giảm dần", "Không đổi", "Tăng dần"],
    correct: 0,
    explanation:
      "Lấy cái cũ ra và đính vào sau cùng liên tiếp sẽ tạo ra trật tự nghịch đảo.",
  },
  {
    text: "Câu 149. Thuộc tính CSS nào điều khiển thứ tự xếp chồng (depth)?",
    options: ["x-index", "z-index", "h-index", "y-index"],
    correct: 1,
    explanation:
      "Trục Z biểu thị chiều sâu, z-index càng lớn thì phần tử càng nằm đè lên trên.",
  },
  {
    text: "Câu 150. return b.apply(this, [x, y]); dùng để làm gì?",
    options: ["Gọi hàm b", "Xóa hàm b", "Khai báo b", "Lỗi"],
    correct: 0,
    explanation:
      "apply() là một phương thức của JS Function dùng để gọi hàm với ngữ cảnh và tham số truyền vào dưới dạng mảng.",
  },
  {
    text: "Câu 151. Kiểu MIME trong HTTP đáp ứng có tác dụng?",
    options: [
      "Giúp trình duyệt chọn ứng dụng/engine xử lý phù hợp",
      "Lưu data",
      "Mã hóa",
      "Nén file",
    ],
    correct: 0,
    explanation:
      "Cho trình duyệt biết file trả về là ảnh, text, hay nhạc... để bật tính năng tương ứng.",
  },
  {
    text: "Câu 152. var a = 123; chuyển thành chuỗi bằng cách nào?",
    options: ["a.convert()", "a.stringValue()", "a.toString()", "a.value()"],
    correct: 2,
    explanation:
      "Hầu hết các kiểu dữ liệu trong JS đều có phương thức toString() mặc định.",
  },
  {
    text: "Câu 153. Khai báo nào sau đây hợp lệ cho ảnh có nhiều nguồn (responsive)?",
    options: [
      "&lt;picture&gt;&lt;source&gt;&lt;img&gt;&lt;/picture&gt;",
      "&lt;picture&gt;&lt;img&gt;&lt;/picture&gt;",
      "&lt;img&gt;&lt;source&gt;",
      "&lt;source&gt;&lt;img&gt;",
    ],
    correct: 1,
    explanation:
      "Thẻ picture bao bọc thẻ img làm mặc định và các thẻ source để cung cấp các lựa chọn khác nhau.",
  },
  {
    text: "Câu 154. Đâu không phải là thuộc tính của đối tượng &lt;input&gt;?",
    options: ["text", "size", "maxlength", "name"],
    correct: 0,
    explanation:
      "'text' là một giá trị của thuộc tính 'type', bản thân nó không phải là tên thuộc tính của input.",
  },
  {
    text: "Câu 155. Đối tượng nào có kiểu hiển thị theo dòng (inline) mặc định?",
    options: ["&lt;h1&gt;", "&lt;div&gt;", "&lt;section&gt;", "&lt;strong&gt;"],
    correct: 3,
    explanation:
      "Thẻ strong (in đậm) là thẻ định dạng nội dung dòng, không tự tạo dòng mới.",
  },
  {
    text: "Câu 156. Bộ chọn nào có tính cụ thể (Specificity) cao nhất?",
    options: [
      "ul#nav li.active a:first-child",
      "ul#nav li.active a::after",
      "ul nav",
      "#ul#nav",
    ],
    correct: 0,
    explanation:
      "Dựa vào số lượng ID (#), Class (.), và Element chọn lựa để tính điểm ưu tiên.",
  },
  {
    text: "Câu 157. Câu lệnh nào sau đây thực hiện tải lại trang web?",
    options: [
      "page.refresh",
      "location.reload()",
      "window.refresh",
      "window.reload",
    ],
    correct: 1,
    explanation:
      "Đối tượng location lưu thông tin URL hiện tại và cung cấp hàm reload().",
  },
  {
    text: "Câu 158. Lệnh prompt trong JavaScript dùng để làm gì?",
    options: [
      "Hiện thông báo OK",
      "Hiện dòng nhắc nhập dữ liệu",
      "Hộp thoại Yes/No",
      "Lỗi dữ liệu",
    ],
    correct: 1,
    explanation:
      "Nó hiển thị một modal kèm theo một ô input văn bản để người dùng điền thông tin.",
  },
  {
    text: "Câu 159. Kết quả: var x = 0; do { console.log(x); } while (x &gt; 0);",
    options: ["0", "null", "Lỗi", "1"],
    correct: 0,
    explanation:
      "do-while luôn chạy vòng đầu tiên vô điều kiện, in ra 0, sau đó 0 &gt; 0 sai nên dừng lại.",
  },
  {
    text: 'Câu 160. var list = document.getElementById("mylist").childNodes; result Item 1, 2, 3?',
    options: ["var i = 1", "var i = 0"],
    correct: 0,
    explanation:
      "ChildNodes bao gồm cả 'text node' (khoảng trắng/xuống dòng), nên cần cẩn trọng khi duyệt chỉ số.",
  },
  {
    text: "Câu 161. Đâu không phải là thuộc tính của plug-in trình duyệt?",
    options: [
      "Chương trình độc lập",
      "Mở nhanh",
      "Liên kết trình duyệt",
      "Trong cửa sổ",
    ],
    correct: 0,
    explanation:
      "Plugin là phần mở rộng tích hợp vào trình duyệt, không phải một phần mềm chạy riêng lẻ bên ngoài.",
  },
  {
    text: "Câu 162. Câu lệnh nào sau đây không tạo ra một đối tượng JavaScript hợp lệ?",
    options: [
      'var obj = {name = "Steve"};',
      'var obj = {name: "Steve"};',
      "var obj = new Object();",
      "var obj = {};",
    ],
    correct: 0,
    explanation:
      "Trong khởi tạo literal của đối tượng, cặp key:value phải dùng dấu hai chấm (:) chứ không dùng dấu bằng (=).",
  },
  {
    text: "Câu 163. Thuộc tính CSS đặt cỡ chữ là?",
    options: ["font-style", "text-style", "font-size", "text-size"],
    correct: 2,
    explanation: "font-size (kích thước phông) là thuộc tính chuẩn.",
  },
  {
    text: "Câu 164. div {color:red;} lồng h1, div, div... có bao nhiêu dòng đỏ?",
    options: ["2", "4", "1", "3"],
    correct: 3,
    explanation:
      "Màu sắc (color) có tính kế thừa. Tất cả các nội dung văn bản bên trong div đều chuyển đỏ trừ khi bị ghi đè.",
  },
  {
    text: "Câu 165. var count = [1,,3]; count[1] là gì?",
    options: ["Error", "2", "undefined", "null"],
    correct: 2,
    explanation:
      "Đây là mảng thưa (sparse array), những vị trí bị bỏ trống giữa các dấu phẩy nhận giá trị undefined.",
  },
  {
    text: "Câu 166. a = [1,2,3,4,5]; a.slice(0,3); kết quả là gì?",
    options: ["[1,2,3,4,5]", "[1,2,3,4]", "[4,5]", "[1,2,3]"],
    correct: 3,
    explanation:
      "Hàm slice(start, end) lấy từ chỉ số start đến sát end (không bao gồm end).",
  },
  {
    text: "Câu 167. Gửi dữ liệu bằng query string:",
    options: ["Chỉ GET/POST", "Chỉ GET", "Chỉ POST", "Bất kỳ phương thức nào"],
    correct: 3,
    explanation:
      "Mặc dù thường dùng với GET, nhưng bạn có thể đính kèm query string vào URL của bất kỳ HTTP request nào.",
  },
  {
    text: "Câu 168. Bao hàm script từ file my.js?",
    options: [
      "&lt;script link=...&gt;",
      "&lt;script src=...&gt;",
      "&lt;script href=...&gt;",
      "&lt;script rel=...&gt;",
    ],
    correct: 1,
    explanation: "src là thuộc tính viết tắt từ 'source' (nguồn sáng).",
  },
  {
    text: "Câu 169. Theo mô hình RGB, phát biểu nào SAI?",
    options: [
      "FF0000 là màu hồng",
      "FFFF00 là vàng",
      "000000 là đen",
      "FFFFFF là trắng",
    ],
    correct: 0,
    explanation: "#FF0000 là Red (Đỏ) thuần túy.",
  },
];

// ==========================================
// LOGIC ĐIỀU KHIỂN GIAO DIỆN VÀ CHẤM ĐIỂM
// ==========================================

let currentMode = "";
let examAnswers = [];
let timeRemaining = 60 * 60; // 60 phút
let timerInterval = null;
let isExamSubmitted = false;

let currentPracticeIdx = 0;
let practiceAnswered = false;

// Khởi tạo mảng đáp án bằng null dựa trên số lượng câu hỏi thực tế
function initSystem() {
  examAnswers = new Array(questions.length).fill(null);
}

function goHome() {
  if (currentMode === "exam" && !isExamSubmitted) {
    if (
      !confirm(
        "Bạn đang làm bài thi. Thoát ra sẽ mất toàn bộ kết quả. Bạn có chắc chắn muốn thoát?",
      )
    )
      return;
  }
  clearInterval(timerInterval);
  document.getElementById("home-screen").classList.remove("hidden");
  document.getElementById("exam-screen").classList.add("hidden");
  document.getElementById("exam-screen").classList.remove("flex");
  document.getElementById("practice-screen").classList.add("hidden");
  document.getElementById("practice-screen").classList.remove("flex");
  document.getElementById("header-controls").classList.add("hidden");
  currentMode = "";
}

// --- LOGIC CHẾ ĐỘ THI ---
function startExam() {
  initSystem();
  currentMode = "exam";
  isExamSubmitted = false;
  timeRemaining = 60 * 60;

  document.getElementById("home-screen").classList.add("hidden");
  document.getElementById("exam-screen").classList.remove("hidden");
  document.getElementById("exam-screen").classList.add("flex");
  document.getElementById("header-controls").classList.remove("hidden");
  document.getElementById("timer-display").classList.remove("hidden");

  document.getElementById("submit-exam-btn").disabled = false;
  document.getElementById("mobile-submit-btn").disabled = false;

  renderExamQuestions();
  renderPalette();
  startTimer();
}

function renderExamQuestions() {
  const container = document.getElementById("exam-questions-list");
  container.innerHTML = "";

  questions.forEach((q, index) => {
    let optionsHtml = "";
    q.options.forEach((opt, optIndex) => {
      optionsHtml += `
                <label class="option-label block p-3 border border-slate-200 rounded-lg bg-white mb-2 relative" id="lbl_q${index}_opt${optIndex}">
                    <input type="radio" name="q${index}" value="${optIndex}" class="hidden" onchange="handleExamSelect(${index}, ${optIndex})">
                    <span class="radio-custom"></span>
                    <span class="text-slate-700 font-medium">${opt}</span>
                </label>
            `;
    });

    const qHtml = `
            <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6" id="exam-q-${index}">
                <h4 class="font-bold text-lg mb-4 flex gap-3">
                    <span class="w-8 h-8 flex-shrink-0 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-sm">${index + 1}</span>
                    <span class="leading-relaxed">${q.text}</span>
                </h4>
                <div class="options-container">
                    ${optionsHtml}
                </div>
                <div id="exam-exp-${index}" class="hidden mt-4 p-4 rounded-lg bg-blue-50 border border-blue-100 text-sm text-blue-800 fade-in">
                    <strong><i class="fa-solid fa-lightbulb text-yellow-500"></i> Giải thích:</strong> ${q.explanation}
                </div>
            </div>
        `;
    container.innerHTML += qHtml;
  });
}

function renderPalette() {
  const container = document.getElementById("exam-palette");
  container.innerHTML = "";
  questions.forEach((_, index) => {
    const isAns = examAnswers[index] !== null;
    container.innerHTML += `
            <button id="pal-btn-${index}" onclick="scrollToQuestion(${index})" 
                class="palette-btn w-10 h-10 rounded-lg border border-slate-300 font-medium text-sm flex items-center justify-center hover:bg-slate-100 ${isAns ? "answered" : ""}">
                ${index + 1}
            </button>
        `;
  });
}

function handleExamSelect(qIndex, optIndex) {
  if (isExamSubmitted) return;
  examAnswers[qIndex] = optIndex;
  document.getElementById(`pal-btn-${qIndex}`).classList.add("answered");
}

function scrollToQuestion(index) {
  const el = document.getElementById(`exam-q-${index}`);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function startTimer() {
  clearInterval(timerInterval);
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeRemaining--;
    updateTimerDisplay();
    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      alert("Đã hết thời gian làm bài. Hệ thống tự động nộp bài.");
      submitExam();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(timeRemaining / 60)
    .toString()
    .padStart(2, "0");
  const s = (timeRemaining % 60).toString().padStart(2, "0");
  const timerEl = document.getElementById("time-text");
  const timerContainer = document.getElementById("timer-display");

  timerEl.innerText = `${m}:${s}`;

  if (timeRemaining < 300) {
    timerContainer.classList.remove("bg-slate-100", "text-slate-700");
    timerContainer.classList.add("bg-red-100", "text-red-700");
  }
}

function confirmSubmit() {
  const answeredCount = examAnswers.filter((a) => a !== null).length;
  document.getElementById("confirm-msg").innerText =
    `Bạn đã làm ${answeredCount}/${questions.length} câu. Bạn có chắc chắn muốn nộp bài không?`;

  const modal = document.getElementById("confirm-modal");
  modal.classList.remove("hidden");
}

function closeModal() {
  document.getElementById("confirm-modal").classList.add("hidden");
}

function submitExam() {
  closeModal();
  clearInterval(timerInterval);
  isExamSubmitted = true;
  document.getElementById("submit-exam-btn").disabled = true;
  document.getElementById("mobile-submit-btn").disabled = true;

  let correctCount = 0;

  questions.forEach((q, index) => {
    const userAns = examAnswers[index];
    const btn = document.getElementById(`pal-btn-${index}`);
    btn.className =
      "palette-btn w-10 h-10 rounded-lg border font-medium text-sm flex items-center justify-center";

    document.getElementById(`exam-exp-${index}`).classList.remove("hidden");

    const correctLbl = document.getElementById(`lbl_q${index}_opt${q.correct}`);
    if (correctLbl) {
      correctLbl.classList.add("correct-answer");
      if (!correctLbl.innerHTML.includes("fa-check")) {
        correctLbl.querySelector("span:last-child").innerHTML +=
          ' <i class="fa-solid fa-check text-green-600 ml-2"></i>';
      }
    }

    if (userAns === q.correct) {
      correctCount++;
      btn.classList.add("correct");
    } else {
      btn.classList.add("wrong");
      if (userAns !== null) {
        const wrongLbl = document.getElementById(`lbl_q${index}_opt${userAns}`);
        if (wrongLbl) {
          wrongLbl.classList.add("wrong-answer");
          if (!wrongLbl.innerHTML.includes("fa-xmark")) {
            wrongLbl.querySelector("span:last-child").innerHTML +=
              ' <i class="fa-solid fa-xmark text-red-600 ml-2"></i>';
          }
        }
      }
    }

    const radios = document.querySelectorAll(`input[name="q${index}"]`);
    radios.forEach((r) => (r.disabled = true));
  });

  document.getElementById("res-score").innerText = (
    (correctCount / questions.length) *
    10
  ).toFixed(1);
  document.getElementById("res-correct").innerText =
    `${correctCount}/${questions.length}`;
  document.getElementById("result-modal").classList.remove("hidden");
}

function viewAnswers() {
  document.getElementById("result-modal").classList.add("hidden");
  document
    .getElementById("exam-questions-container")
    .scrollTo({ top: 0, behavior: "smooth" });
}

// --- LOGIC CHẾ ĐỘ TỰ HỌC ---
function startPractice() {
  initSystem();
  currentMode = "practice";

  document.getElementById("home-screen").classList.add("hidden");
  document.getElementById("practice-screen").classList.remove("hidden");
  document.getElementById("practice-screen").classList.add("flex");
  document.getElementById("header-controls").classList.remove("hidden");
  document.getElementById("timer-display").classList.add("hidden");

  // Hide single-question navigation controls
  const prevBtn = document.getElementById("practice-prev-btn");
  const nextBtn = document.getElementById("practice-next-btn");
  if (prevBtn) prevBtn.style.display = "none";
  if (nextBtn) nextBtn.style.display = "none";

  // Per-question answered state
  window.practiceAnsweredStates = new Array(questions.length).fill(false);

  renderPracticeAll();
}

function renderPracticeAll() {
  const container = document.getElementById("practice-container");
  container.innerHTML = "";

  questions.forEach((q, qIndex) => {
    let optsHtml = "";
    q.options.forEach((opt, optIndex) => {
      optsHtml += `
            <div id="prac-${qIndex}-opt-${optIndex}" class="practice-opt border border-slate-200 rounded-xl p-4 cursor-pointer hover:bg-slate-50 transition-colors flex items-center mb-3"
                 onclick="handlePracticeSelect(${qIndex}, ${optIndex})">
                <div class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center mr-4 shrink-0 opt-letter">
                    ${String.fromCharCode(65 + optIndex)}
                </div>
                <span class="text-slate-700 font-medium">${opt}</span>
            </div>
        `;
    });

    const qHtml = `
            <div class="bg-white rounded-2xl shadow-sm border p-6 sm:p-8 mb-6">
                <div class="mb-4">
                    <h4 class="font-bold text-lg">Câu ${qIndex + 1}</h4>
                    <div class="text-slate-700 mt-2">${q.text}</div>
                </div>
                <div class="space-y-3" id="prac-opts-${qIndex}">
                    ${optsHtml}
                </div>
                <div id="prac-exp-${qIndex}" class="hidden mt-4 p-4 rounded-xl border border-blue-200 bg-blue-50">
                    <h4 class="font-bold text-blue-800 mb-2"><i class="fa-solid fa-lightbulb"></i> Giải thích:</h4>
                    <p class="text-blue-900 text-sm">${q.explanation}</p>
                </div>
            </div>
        `;

    container.innerHTML += qHtml;
  });
}

function handlePracticeSelect(qIndex, selectedIndex) {
  if (!window.practiceAnsweredStates)
    window.practiceAnsweredStates = new Array(questions.length).fill(false);
  if (window.practiceAnsweredStates[qIndex]) return;
  window.practiceAnsweredStates[qIndex] = true;

  const q = questions[qIndex];
  const opts = Array.from(
    document.querySelectorAll(`#prac-opts-${qIndex} .practice-opt`),
  );

  opts.forEach((optEl, idx) => {
    optEl.classList.remove("hover:bg-slate-50", "cursor-pointer");
    if (idx === q.correct) {
      optEl.classList.add("correct-answer");
      const letter = optEl.querySelector(".opt-letter");
      if (letter) {
        letter.classList.remove("bg-slate-100");
        letter.classList.add("bg-green-500", "text-white");
      }
    } else if (idx === selectedIndex && selectedIndex !== q.correct) {
      optEl.classList.add("wrong-answer");
      const letter = optEl.querySelector(".opt-letter");
      if (letter) {
        letter.classList.remove("bg-slate-100");
        letter.classList.add("bg-red-500", "text-white");
      }
    } else {
      optEl.classList.add("opacity-50");
    }
  });

  const exp = document.getElementById(`prac-exp-${qIndex}`);
  if (exp) exp.classList.remove("hidden");
}

function handlePracticeNext() {
  if (currentPracticeIdx < questions.length - 1) {
    currentPracticeIdx++;
    loadPracticeQuestion();
  } else {
    goHome();
  }
}

function prevPractice() {
  if (currentPracticeIdx > 0) {
    currentPracticeIdx--;
    loadPracticeQuestion();
  }
}

// Khởi chạy khi load xong
window.onload = initSystem;
