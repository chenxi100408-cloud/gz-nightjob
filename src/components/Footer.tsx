import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t-2 border-gold mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
          <div>
            <h4 className="text-gold font-bold mb-3">关于我们</h4>
            <p className="text-gray-400 leading-relaxed">
              广州夜场招聘网专注于广州地区夜场行业人才招聘，提供KTV、酒店、夜总会、会所等优质岗位。
            </p>
          </div>
          <div>
            <h4 className="text-gold font-bold mb-3">快速导航</h4>
            <ul className="space-y-1 text-gray-400">
              <li><Link href="/" className="hover:text-gold">首页</Link></li>
              <li><Link href="/ktv" className="hover:text-gold">KTV招聘</Link></li>
              <li><Link href="/hotel" className="hover:text-gold">酒店招聘</Link></li>
              <li><Link href="/nightclub" className="hover:text-gold">夜总会招聘</Link></li>
              <li><Link href="/club" className="hover:text-gold">会所招聘</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-gold font-bold mb-3">联系合作</h4>
            <ul className="space-y-1 text-gray-400">
              <li>📞 17266833479</li>
              <li>📧 7839918@qq.com</li>
              <li>📍 广州市白云区</li>
              <li>⏰ 24小时在线</li>
            </ul>
          </div>
          <div>
            <h4 className="text-gold font-bold mb-3">温馨提示</h4>
            <p className="text-gray-400 leading-relaxed text-xs">
              本站所有招聘信息仅供参考，面试前请核实雇主身份及岗位真实性，注意人身和财产安全。
            </p>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-gray-800 text-center text-xs text-gray-500">
          <p>© 2026 广州夜场招聘网 · All Rights Reserved</p>
          <p className="mt-1">
            <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener" className="hover:text-gold">粤ICP备2026066353号-2</a> · 本站仅供合法招聘用途
          </p>
        </div>
      </div>
    </footer>
  );
}