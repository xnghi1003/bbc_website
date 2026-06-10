import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  MapPin, 
  Calendar, 
  Ticket, 
  CheckCircle, 
  Upload, 
  Info, 
  ChevronRight,
  Phone,
  Mail,
  ImageIcon,
  Loader2
} from 'lucide-react';

// BƯỚC QUAN TRỌNG: Thay thế chuỗi này bằng Web App URL bạn lấy được từ Google Apps Script
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby7uXcMZWRoukW5tOYTy2ibrZ03N2WCgTxt4WF1sSURG3TAHJYaLvrodlcebvKwmLwX/exec";

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    seatCount: 1,
    paymentProofName: null
  });
  const [image, setImage] = useState(null);

  // Tự động cuộn lên đầu trang khi chuyển tab
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleNav = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Xử lý file ảnh tải lên và mã hóa thành Base64
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, paymentProofName: file.name }));
      const reader = new FileReader();
      reader.onloadend = () => {
  const base64String = reader.result.split(',')[1];
  setImage(base64String);
};
      reader.readAsDataURL(file);
    }
  };

  // Hàm gửi dữ liệu đến Google Sheets
  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    
    if (!image) {
      alert("Vui lòng tải lên ảnh chụp minh chứng thanh toán!");
      return;
    }

    if (GOOGLE_SCRIPT_URL === "THAY_BANG_LINK_WEB_APP_CUA_BAN_O_DAY") {
      alert("Hệ thống đang chạy ở chế độ thử nghiệm (Chưa gắn Link Google Script). Form sẽ chuyển qua trang xác nhận giả định.");
      handleNav('confirmation');
      return;
    }

    setIsSubmitting(true);

    try {
      // Sử dụng FormData thay vì JSON payload như yêu cầu
      const payload = {
  fullName: formData.fullName,
  mobile: formData.mobile,
  email: formData.email,
  seatCount: formData.seatCount,
  fileName: formData.paymentProofName,
  image: image
};

await fetch(GOOGLE_SCRIPT_URL, {
  method: "POST",
  mode: "no-cors",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(payload)
});

handleNav("confirmation");
    } catch (error) {
      console.error("Lỗi:", error);
      alert("Không thể kết nối đến máy chủ. Vui lòng thử lại sau.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- Các trang thành phần ---

  const Home = () => (
    <div className="animate-fade-in text-stone-200">
      <div className="relative h-96 flex items-center justify-center rounded-2xl overflow-hidden mb-12 border border-stone-700 shadow-2xl">
        <div className="absolute inset-0 bg-stone-900 bg-opacity-80 z-10"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518943701174-17e4affebaff?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="relative z-20 text-center px-6">
          <Clock className="w-16 h-16 mx-auto mb-4 text-amber-500/80" />
          <h1 className="text-5xl md:text-7xl font-viet-serif font-bold mb-4 tracking-wider text-stone-100 uppercase">Khắc</h1>
          <p className="text-xl md:text-2xl font-light tracking-widest text-stone-400 mb-6 uppercase">BBC Showcase 2026</p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-stone-300 font-medium">
            <span className="flex items-center gap-2 bg-stone-800/80 px-4 py-2 rounded-full border border-stone-700"><Calendar size={18} className="text-amber-600"/> 22 Tháng 8, 2026</span>
            <span className="flex items-center gap-2 bg-stone-800/80 px-4 py-2 rounded-full border border-stone-700"><MapPin size={18} className="text-amber-600"/> Hội Trường ĐHQG-HCM</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-12">
        <div className="bg-stone-800/50 p-8 rounded-2xl border border-stone-700 shadow-lg">
          <h2 className="text-3xl font-viet-serif text-amber-500 mb-4">Hành Trình Xuyên Thời Gian</h2>
          <p className="text-stone-300 mb-6 leading-relaxed">
            Chào mừng bạn đến với BBC Showcase 2026. Lấy cảm hứng từ nghệ thuật điêu khắc đá Việt Nam và nhịp đập không ngừng của thời gian, chúng tôi mang đến "KHẮC" — một sự tôn vinh về sự trưởng thành, lòng kiên nhẫn và những khoảnh khắc quý giá đã định hình nên con người chúng ta.
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-3"><CheckCircle size={20} className="text-amber-600"/> Hình Ảnh & Màn Trình Diễn Mãn Nhãn</li>
            <li className="flex items-center gap-3"><CheckCircle size={20} className="text-amber-600"/> Không Gian Mộc Mạc, Đậm Chất Nghệ Thuật</li>
            <li className="flex items-center gap-3"><CheckCircle size={20} className="text-amber-600"/> Câu Chuyện Về Thời Gian Và Sự Trưởng Thành</li>
          </ul>
          <button 
            onClick={() => handleNav('about')}
            className="w-full flex items-center justify-between bg-stone-700 hover:bg-stone-600 text-white px-6 py-4 rounded-xl transition font-medium"
          >
            <span>Khám Phá Câu Chuyện</span>
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-stone-800/50 p-8 rounded-2xl border border-stone-700 shadow-lg flex-grow flex flex-col justify-center items-center text-center">
             <Ticket className="w-12 h-12 text-amber-500 mb-4" />
             <h3 className="text-2xl font-viet-serif mb-2">Giữ Chỗ Ngay</h3>
             <p className="text-stone-400 mb-6">Số lượng vé có hạn. Hãy đặt trước hành trình xuyên thời gian của bạn ngay hôm nay.</p>
             <button 
                onClick={() => handleNav('buy')}
                className="w-full py-4 bg-amber-600 hover:bg-amber-500 text-stone-900 font-bold text-lg rounded-xl transition shadow-[0_0_15px_rgba(217,119,6,0.4)]"
              >
                Mua Vé Ngay
              </button>
          </div>
        </div>
      </div>
    </div>
  );

  const About = () => (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-viet-serif text-amber-500 mb-4 border-b border-stone-700 pb-6 inline-block uppercase">Ý Tưởng "Khắc"</h2>
      </div>

      <div className="bg-stone-800/60 p-8 md:p-12 rounded-2xl border border-stone-700 shadow-xl mb-12 space-y-8 text-lg text-stone-300 leading-relaxed font-light">
        <p>
          <strong className="text-xl text-stone-100 font-viet-serif">Chất liệu: ĐÁ</strong><br />
          Lấy cảm hứng từ nghệ thuật điêu khắc, chạm khắc trên đá của Việt Nam, chương trình mượn ý tưởng và dùng hình tượng mộc mạc, đơn sơ để loại bỏ những gì hào nhoáng bề ngoài, tôn vinh vẻ đẹp nguyên bản và bền bỉ bên trong.
        </p>
        
        <div className="border-l-4 border-amber-600 pl-6 my-8 py-2 bg-stone-900/40 rounded-r-lg">
          <p>
            <strong className="text-xl text-stone-100 font-viet-serif">Hình tượng chủ đạo: ĐỒNG HỒ</strong><br />
            Hình tượng xuyên suốt chương trình là Đồng Hồ, gắn liền với đa tầng ý nghĩa của từ <strong>"Khắc"</strong>.
          </p>
        </div>

        <ul className="space-y-6">
          <li className="flex gap-4">
            <div className="mt-1 bg-stone-700 p-2 rounded-full h-fit"><Clock size={20} className="text-amber-500"/></div>
            <div>
              <strong className="text-stone-100">Khắc (đơn vị đo thời gian):</strong> Quá trình con người ta trưởng thành đều đong đếm bằng thời gian. Mỗi khắc, mỗi giờ trôi qua, ta đều nhận được những điều quý giá để hoàn thiện nhân cách chính mình.
            </div>
          </li>
          <li className="flex gap-4">
            <div className="mt-1 bg-stone-700 p-2 rounded-full h-fit"><ImageIcon size={20} className="text-amber-500"/></div>
            <div>
              <strong className="text-stone-100">Khắc (chạm khắc, điêu khắc):</strong> Bất kỳ việc gì cũng đều cần trải qua một quá trình rèn giũa dài lâu, giống như tạc đá, mới thu nhận được kết quả xứng đáng.
            </div>
          </li>
          <li className="flex gap-4">
            <div className="mt-1 bg-stone-700 p-2 rounded-full h-fit"><CheckCircle size={20} className="text-amber-500"/></div>
            <div>
              <strong className="text-stone-100">Khắc (khắc ghi):</strong> Ghi nhớ một ai đó trong lòng đều cần có thời gian đồng hành và gắn bó.
            </div>
          </li>
        </ul>

        <p className="text-center italic text-stone-400 mt-8 pt-8 border-t border-stone-700">
          "Hình ảnh đồng hồ bao quát về cả một quá trình, để con người ta cảm nhận được sự quý giá của thời gian trôi qua và hành trình trưởng thành, biết trân trọng hiện tại và hướng tới tương lai."
        </p>
      </div>

      <div className="flex justify-end">
        <button 
          onClick={() => handleNav('seatmap')}
          className="flex items-center gap-2 bg-stone-700 hover:bg-stone-600 text-white px-8 py-3 rounded-full transition font-medium"
        >
          Tiếp theo: Xem Sơ Đồ Ghế <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );

  const SeatMap = () => (
    <div className="animate-fade-in max-w-5xl mx-auto">
      <h2 className="text-4xl font-viet-serif text-amber-500 mb-8 text-center uppercase">Sơ Đồ Ghế Ngồi</h2>
      
      <div className="bg-red-900/20 border border-red-500/50 rounded-xl p-6 mb-8 flex items-start gap-4">
        <Info className="text-red-400 shrink-0 mt-1" size={24} />
        <div>
          <h4 className="text-red-400 font-bold text-lg mb-1">Lưu Ý Quan Trọng Về Chỗ Ngồi</h4>
          <ul className="list-disc list-inside text-stone-300 space-y-1">
            <li>Vị trí ghế ngồi sẽ do <strong>Ban Tổ Chức (BTC) sắp xếp</strong>.</li>
            <li>Khán giả <strong>không thể</strong> tự chọn vị trí ghế cụ thể.</li>
            <li>Vị trí ghế chính xác của bạn sẽ được xác nhận qua email khi gần đến ngày sự kiện.</li>
          </ul>
        </div>
      </div>

      <div className="bg-stone-800 border border-stone-700 rounded-2xl p-8 mb-8">
        <div className="w-full max-w-2xl mx-auto bg-stone-900 rounded-3xl p-6 border-4 border-stone-700 shadow-2xl relative">
          <div className="w-3/4 mx-auto h-12 bg-stone-700 rounded-b-3xl mb-12 flex items-center justify-center text-stone-400 font-bold tracking-widest uppercase">
            Sân Khấu
          </div>
          
          <div className="space-y-6">
            <div className="text-center text-sm font-bold text-amber-500 mb-2">KHU A (Phía Trước)</div>
            <div className="grid grid-cols-8 gap-2 mb-8">
              {[...Array(24)].map((_, i) => (
                <div key={`za-${i}`} className="h-8 bg-amber-600/30 border border-amber-600/50 rounded-t-lg rounded-b-sm flex items-center justify-center"></div>
              ))}
            </div>

            <div className="text-center text-sm font-bold text-stone-400 mb-2">KHU B (Giữa)</div>
            <div className="grid grid-cols-10 gap-2 mb-8">
              {[...Array(40)].map((_, i) => (
                <div key={`zb-${i}`} className="h-8 bg-stone-700 border border-stone-600 rounded-t-lg rounded-b-sm flex items-center justify-center"></div>
              ))}
            </div>

            <div className="text-center text-sm font-bold text-stone-500 mb-2">KHU C (Phía Sau)</div>
            <div className="grid grid-cols-12 gap-2">
              {[...Array(48)].map((_, i) => (
                <div key={`zc-${i}`} className="h-8 bg-stone-800 border border-stone-700 rounded-t-lg rounded-b-sm flex items-center justify-center"></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button onClick={() => handleNav('about')} className="text-stone-400 hover:text-white transition">← Quay Lại</button>
        <button 
          onClick={() => handleNav('ticketinfo')}
          className="flex items-center gap-2 bg-stone-700 hover:bg-stone-600 text-white px-8 py-3 rounded-full transition font-medium"
        >
          Tiếp theo: Thông Tin Vé <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );

  const TicketInfo = () => (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <h2 className="text-4xl font-viet-serif text-amber-500 mb-8 text-center uppercase">Thông Tin Vé</h2>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-stone-800/60 border border-stone-700 p-8 rounded-2xl flex flex-col justify-center items-center text-center">
          <Ticket size={48} className="text-amber-500 mb-4" />
          <h3 className="text-2xl font-viet-serif text-stone-100 mb-2">Vé Tiêu Chuẩn</h3>
          <p className="text-5xl font-bold text-amber-600 mb-4">250.000<span className="text-xl text-stone-400 font-normal"> VNĐ</span></p>
          <p className="text-stone-400 mb-2">Ngày diễn ra: 22/08/2026</p>
          <p className="text-stone-500 text-sm italic">Đồng giá cho mọi khu vực. Ghế do BTC sắp xếp.</p>
        </div>

        <div className="bg-stone-800/60 border border-stone-700 p-8 rounded-2xl">
          <h3 className="text-xl font-bold text-stone-100 mb-4 border-b border-stone-700 pb-2">Hướng Dẫn Thanh Toán</h3>
          <p className="text-stone-300 mb-4 text-sm">Vui lòng chuyển khoản tổng số tiền vé đến tài khoản dưới đây trước khi điền form đặt vé.</p>
          
          <div className="bg-stone-900 p-4 rounded-xl border border-stone-700 space-y-3 font-mono text-sm mb-4">
            <div className="flex justify-between border-b border-stone-800 pb-2">
              <span className="text-stone-500">Ngân Hàng</span>
              <span className="text-amber-500 font-bold">Vietcombank (VCB)</span>
            </div>
            <div className="flex justify-between border-b border-stone-800 pb-2">
              <span className="text-stone-500">Số Tài Khoản</span>
              <span className="text-stone-200 font-bold tracking-wider">1234 5678 9999</span>
            </div>
            <div className="flex justify-between border-b border-stone-800 pb-2">
              <span className="text-stone-500">Tên Tài Khoản</span>
              <span className="text-stone-200 font-bold">BBC SHOWCASE 2026</span>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-stone-500">Cú Pháp</span>
              <span className="text-amber-500 font-bold bg-amber-900/20 px-2 py-1 rounded">Tên + SĐT</span>
            </div>
          </div>
          
          <p className="text-xs text-stone-400">Ví dụ: <span className="text-stone-300">Nguyen Van A 0901234567</span></p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button onClick={() => handleNav('seatmap')} className="text-stone-400 hover:text-white transition">← Quay Lại</button>
        <button 
          onClick={() => handleNav('buy')}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-stone-900 px-8 py-3 rounded-full transition font-bold"
        >
          Tiến hành điền Form <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );

  const BuyTicket = () => (
    <div className="animate-fade-in max-w-3xl mx-auto">
      <div className="bg-stone-800 border border-stone-700 p-8 md:p-12 rounded-3xl shadow-2xl">
        <h2 className="text-3xl font-viet-serif text-amber-500 mb-2 text-center uppercase">Form Đặt Vé</h2>
        <p className="text-stone-400 text-center mb-8 pb-8 border-b border-stone-700">Vui lòng điền thông tin và tải lên minh chứng thanh toán để hoàn tất đặt chỗ.</p>

        <form onSubmit={handleSubmitOrder} className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-stone-200 mb-4 flex items-center gap-2">
              <span className="bg-amber-900/50 text-amber-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span> 
              Thông Tin Cá Nhân
            </h3>
            
            <div>
              <label className="block text-stone-400 text-sm mb-2">Họ và Tên *</label>
              <input 
                required
                type="text" 
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full bg-stone-900 border border-stone-700 text-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:border-amber-500 transition"
                placeholder="VD: Nguyen Van A"
              />
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-stone-400 text-sm mb-2">Số Điện Thoại *</label>
                <input 
                  required
                  type="tel" 
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  className="w-full bg-stone-900 border border-stone-700 text-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:border-amber-500 transition"
                  placeholder="VD: 090 123 4567"
                />
              </div>
              <div>
                <label className="block text-stone-400 text-sm mb-2">Địa Chỉ Email *</label>
                <input 
                  required
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-stone-900 border border-stone-700 text-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:border-amber-500 transition"
                  placeholder="VD: email@example.com"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-stone-700">
            <h3 className="text-lg font-bold text-stone-200 mb-4 flex items-center gap-2">
              <span className="bg-amber-900/50 text-amber-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span> 
              Số Lượng Vé
            </h3>
            <div>
              <label className="block text-stone-400 text-sm mb-2">Bạn muốn mua bao nhiêu vé? *</label>
              <select 
                name="seatCount"
                value={formData.seatCount}
                onChange={handleInputChange}
                className="w-full bg-stone-900 border border-stone-700 text-stone-200 px-4 py-3 rounded-xl focus:outline-none focus:border-amber-500 transition appearance-none"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <option key={num} value={num}>{num} Vé</option>
                ))}
              </select>
              <p className="text-right text-amber-500 font-bold mt-2">
                Tổng cộng: {(formData.seatCount * 250000).toLocaleString()} VNĐ
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-stone-700">
             <h3 className="text-lg font-bold text-stone-200 mb-4 flex items-center gap-2">
              <span className="bg-amber-900/50 text-amber-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span> 
              Xác Nhận Thanh Toán
            </h3>
            <p className="text-sm text-stone-400 mb-4">Vui lòng tải lên ảnh chụp màn hình biên lai chuyển khoản ngân hàng.</p>
            
            <label className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-stone-600 border-dashed rounded-xl hover:bg-stone-700/50 transition bg-stone-900">
              <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4 text-center">
                <Upload className="w-8 h-8 text-stone-500 mb-2" />
                <p className="text-sm text-stone-400 truncate w-full">
                  {formData.paymentProofName ? (
                    <span className="text-amber-500 font-medium block truncate">{formData.paymentProofName}</span>
                  ) : (
                    <span>Nhấp để tải lên ảnh (JPG, PNG)</span>
                  )}
                </p>
              </div>
              <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} required />
            </label>
          </div>

          <div className="pt-8">
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 bg-amber-600 text-stone-900 font-bold text-lg rounded-xl transition shadow-[0_0_15px_rgba(217,119,6,0.3)] flex justify-center items-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-amber-500'}`}
            >
              {isSubmitting ? <><Loader2 className="animate-spin" size={24}/> Đang gửi dữ liệu...</> : 'Xác Nhận & Gửi Form'}
            </button>
            <button type="button" onClick={() => handleNav('ticketinfo')} className="w-full mt-4 text-stone-400 hover:text-white transition text-sm">Hủy và quay lại</button>
          </div>
        </form>
      </div>
    </div>
  );

  const Confirmation = () => (
    <div className="animate-fade-in max-w-2xl mx-auto text-center py-12">
      <div className="w-24 h-24 bg-green-900/30 border-4 border-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
        <CheckCircle className="w-12 h-12 text-green-500" />
      </div>
      <h2 className="text-4xl font-viet-serif text-amber-500 mb-6 uppercase">Đã Nhận Đơn Đặt Vé!</h2>
      
      <div className="bg-stone-800 border border-stone-700 p-8 rounded-2xl mb-8 text-stone-300">
        <p className="mb-6 text-lg">Cảm ơn bạn, <strong className="text-white">{formData.fullName || "Khán giả"}</strong>. Chúng tôi đã nhận được thông tin đặt vé cho sự kiện BBC Showcase 2026: KHẮC.</p>
        
        <div className="border border-amber-900/50 bg-amber-900/10 rounded-xl p-4 text-left space-y-3 mb-6">
          <p className="flex items-start gap-3">
            <Info className="text-amber-500 shrink-0 mt-1" size={20}/>
            <span><strong>Lưu ý:</strong> Vị trí ghế ngồi sẽ do BTC sắp xếp. Khán giả không được chọn chỗ ngồi cụ thể.</span>
          </p>
          <p className="flex items-start gap-3">
            <Mail className="text-amber-500 shrink-0 mt-1" size={20}/>
            <span>Một email xác nhận kèm theo vé điện tử và số ghế sẽ được gửi đến <strong>{formData.email || "email của bạn"}</strong> sau khi chúng tôi đối soát thanh toán thành công.</span>
          </p>
        </div>

        <p className="text-sm text-stone-400">Nếu có bất kỳ thắc mắc nào, vui lòng liên hệ bộ phận hỗ trợ của chúng tôi.</p>
      </div>

      <button 
        onClick={() => {
          setFormData({ fullName: '', mobile: '', email: '', seatCount: 1, paymentProofName: null });
          setImage(null);
          handleNav('home');
        }}
        className="px-8 py-3 bg-stone-700 hover:bg-stone-600 text-white rounded-full transition font-medium"
      >
        Về Trang Chủ
      </button>
    </div>
  );

  return (
    <>
      {/* Import Google Font cho Tiếng Việt */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
        .font-viet-serif { font-family: 'Playfair Display', serif; }
      `}} />
      
      <div className="min-h-screen bg-stone-950 font-sans text-stone-200 selection:bg-amber-900 selection:text-white pb-20">
        <nav className="sticky top-0 z-50 bg-stone-950/90 backdrop-blur-md border-b border-stone-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <div className="flex-shrink-0 cursor-pointer flex items-center gap-2" onClick={() => handleNav('home')}>
                <Clock className="text-amber-600" size={28} />
                <span className="font-viet-serif font-bold text-2xl tracking-widest text-stone-100 uppercase">Khắc</span>
              </div>
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-8">
                  {[{id: 'home', label: 'Trang Chủ'}, {id: 'about', label: 'Về Chương Trình'}, {id: 'seatmap', label: 'Sơ Đồ Ghế'}, {id: 'ticketinfo', label: 'Thông Tin Vé'}].map((page) => (
                    <button
                      key={page.id}
                      onClick={() => handleNav(page.id)}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition uppercase tracking-wider ${
                        currentPage === page.id 
                          ? 'text-amber-500 bg-stone-800/50' 
                          : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/30'
                      }`}
                    >
                      {page.label}
                    </button>
                  ))}
                  <button
                    onClick={() => handleNav('buy')}
                    className="bg-amber-600 hover:bg-amber-500 text-stone-900 px-6 py-2 rounded-full text-sm font-bold transition shadow-lg shadow-amber-900/20"
                  >
                    Mua Vé
                  </button>
                </div>
              </div>
              
              <div className="md:hidden">
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-stone-400 hover:text-white p-2"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {isMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden bg-stone-900 border-b border-stone-800 px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {[{id: 'home', label: 'Trang Chủ'}, {id: 'about', label: 'Về Chương Trình'}, {id: 'seatmap', label: 'Sơ Đồ Ghế'}, {id: 'ticketinfo', label: 'Thông Tin Vé'}].map((page) => (
                <button
                  key={page.id}
                  onClick={() => handleNav(page.id)}
                  className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium uppercase tracking-wider ${
                    currentPage === page.id ? 'text-amber-500 bg-stone-800' : 'text-stone-400 hover:text-white hover:bg-stone-800'
                  }`}
                >
                  {page.label}
                </button>
              ))}
              <button
                onClick={() => handleNav('buy')}
                className="block w-full text-center mt-4 bg-amber-600 text-stone-900 px-3 py-3 rounded-md text-base font-bold"
              >
                Mua Vé
              </button>
            </div>
          )}
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[calc(100vh-200px)]">
          {currentPage === 'home' && Home()}
          {currentPage === 'about' && About()}
          {currentPage === 'seatmap' && SeatMap()}
          {currentPage === 'ticketinfo' && TicketInfo()}
          {currentPage === 'buy' && BuyTicket()}
          {currentPage === 'confirmation' && Confirmation()}
        </main>

        <footer className="bg-stone-900 border-t border-stone-800 py-12 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <Clock className="text-amber-600" size={24} />
                <span className="font-viet-serif font-bold text-xl tracking-widest text-stone-100 uppercase">Khắc</span>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed">
                BBC Showcase 2026.<br/>Một hành trình tạc vào đá, đong đếm bằng thời gian.
              </p>
            </div>
            <div>
              <h4 className="text-stone-100 font-bold mb-4 uppercase tracking-wider text-sm">Ban Tổ Chức</h4>
              <p className="text-stone-400 text-sm">BBC Event Management<br/>ĐHQG-HCM Campus</p>
            </div>
            <div>
              <h4 className="text-stone-100 font-bold mb-4 uppercase tracking-wider text-sm">Liên Hệ</h4>
              <ul className="space-y-2 text-sm text-stone-400">
                <li className="flex items-center justify-center md:justify-start gap-2"><Phone size={16} className="text-amber-600"/> (+84) 123 456 789</li>
                <li className="flex items-center justify-center md:justify-start gap-2"><Mail size={16} className="text-amber-600"/> support@bbcshowcase2026.com</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-stone-800 text-center text-xs text-stone-500">
            &copy; 2026 BBC Showcase. Tất cả các quyền được bảo lưu. Ghế ngồi do BTC sắp xếp.
          </div>
        </footer>
      </div>
    </>
  );
}