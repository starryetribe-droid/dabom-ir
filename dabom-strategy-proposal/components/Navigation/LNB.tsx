import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MenuItem {
    title: string;
    id?: string;
    children?: MenuItem[];
}

const menuData: MenuItem[] = [
    {
        title: "Presentation Slides",
        children: [
            { title: "01. 회사 개요", id: "slide01-introduction" },
            { title: "02. 서비스 시작 동기", id: "slide02-problem" },
            { title: "03. 과학적 근거", id: "slide03-solution" },
            { title: "04. 서비스 구성 & UX", id: "slide04-product" },
            { title: "05. RCT 임상 검증", id: "slide05-evidence" },
            { title: "06. 핵심 기술 & IP", id: "slide06-technology" },
            { title: "07. 시장 규모", id: "slide07-market" },
            { title: "08. 목표 고객", id: "slide08-target" },
            { title: "09. 경쟁 분석", id: "slide09-competition" },
            { title: "10. 수익 구조", id: "slide10-business-model" },
            { title: "11. 사업화 성과", id: "slide11-traction" },
            { title: "12. 사업화 전략", id: "slide12-roadmap" },
            { title: "13. 대표자 및 팀 역량", id: "slide13-team" },
            { title: "14. 자금 운용 계획", id: "slide14-funding" },
            { title: "15. 투자 제안", id: "slide15-closing" }
        ]
    }
];

const AccordionItem: React.FC<{ item: MenuItem; depth: number }> = ({ item, depth }) => {
    const [isOpen, setIsOpen] = useState(depth === 0); // Root is open by default
    const hasChildren = item.children && item.children.length > 0;

    const handleClick = (e: React.MouseEvent) => {
        if (hasChildren) {
            setIsOpen(!isOpen);
        } else if (item.id) {
            const element = document.getElementById(item.id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <div className="flex flex-col">
            <div 
                onClick={handleClick}
                className={`
                    cursor-pointer flex items-center py-1 px-2 transition-all duration-300
                    ${hasChildren ? 'font-bold' : 'font-medium'}
                    hover:text-kb-black rounded
                `}
                style={{ paddingLeft: `${depth * 8 + 8}px` }}
            >
                {hasChildren && (
                    <i className={`fa-solid fa-chevron-right text-[8px] mr-1.5 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}></i>
                )}
                <span className="truncate">{item.title}</span>
            </div>
            
            <AnimatePresence>
                {isOpen && hasChildren && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        {item.children!.map((child, idx) => (
                            <AccordionItem key={idx} item={child} depth={depth + 1} />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export const LNB: React.FC = () => {
    return (
        <nav 
            className="fixed top-0 left-0 h-screen w-[200px] z-[90] flex flex-col pt-[60px] pb-10 
                       text-[10px] text-gray-400 select-none pointer-events-auto
                       bg-transparent
                       opacity-[0.12] hover:opacity-100 transition-opacity duration-500 ease-in-out"
        >
            <div className="flex-1 overflow-y-auto no-scrollbar px-4">
                {menuData.map((item, idx) => (
                    <AccordionItem key={idx} item={item} depth={0} />
                ))}
            </div>
            
            {/* Subtle help text */}
            <div className="px-6 py-4 opacity-50 italic text-[9px]">
                Hover to reveal menu
            </div>
        </nav>
    );
};
