import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide11Traction: React.FC = () => {
    return (
        <SectionWrapper id="slide11-traction" className="bg-[#FBFBFD]" pageNumber={11}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            TRACTION · 사업화 성과
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        이미 달리고 있다, <span className="text-blue-600 underline underline-offset-8 decoration-4">'실행력이 증명된 팀'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        RCT 완료 + 앱 출시 + 공공기관 파트너십 + 특허 4건 + 논문 출판
                    </p>
                </FadeIn>

                <FadeIn delay={100} className="w-full">
                    {/* Grid of 6 Cards */}
                    <div className="grid grid-cols-3 grid-rows-2 gap-6 w-full mb-5">
                        {/* Row 1, Col 1 */}
                        <div className="bg-white border border-gray-200 rounded-[2rem] p-6 shadow-sm flex flex-col items-center text-center group hover:border-blue-300 hover:shadow-md transition-all">
                            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center text-[28px] mb-4 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-stethoscope"></i>
                            </div>
                            <h3 className="text-gray-400 font-bold text-[16px] uppercase tracking-widest mb-1">임상</h3>
                            <div className="text-gray-900 font-black text-[22px] mb-2">N=30 RCT 완료</div>
                            <p className="text-gray-500 text-[16px] font-medium">우울 40%↓ / 불안 34%↓</p>
                        </div>
                        
                        {/* Row 1, Col 2 */}
                        <div className="bg-white border border-gray-200 rounded-[2rem] p-6 shadow-sm flex flex-col items-center text-center group hover:border-blue-200 hover:shadow-md transition-all">
                            <div className="w-16 h-16 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center text-[28px] mb-4 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-handshake"></i>
                            </div>
                            <h3 className="text-gray-400 font-bold text-[16px] uppercase tracking-widest mb-1">파트너십</h3>
                            <div className="text-gray-900 font-black text-[22px] mb-2">5개 공공기관</div>
                            <p className="text-gray-500 text-[16px] font-medium">대한노인회 등 현장 실증 협업</p>
                        </div>
                        
                        {/* Row 1, Col 3 */}
                        <div className="bg-white border border-gray-200 rounded-[2rem] p-6 shadow-sm flex flex-col items-center text-center group hover:border-blue-200 hover:shadow-md transition-all">
                            <div className="w-16 h-16 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center text-[28px] mb-4 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-mobile-screen"></i>
                            </div>
                            <h3 className="text-gray-400 font-bold text-[16px] uppercase tracking-widest mb-1">서비스</h3>
                            <div className="text-gray-900 font-black text-[22px] mb-2">MVP 앱 출시</div>
                            <p className="text-gray-500 text-[16px] font-medium">iOS / Android 양대 마켓 배포</p>
                        </div>
                        
                        {/* Row 2, Col 1 */}
                        <div className="bg-white border border-gray-200 rounded-[2rem] p-6 shadow-sm flex flex-col items-center text-center group hover:border-blue-200 hover:shadow-md transition-all">
                            <div className="w-16 h-16 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center text-[28px] mb-4 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-file-contract"></i>
                            </div>
                            <h3 className="text-gray-400 font-bold text-[16px] uppercase tracking-widest mb-1">IP 자산</h3>
                            <div className="text-gray-900 font-black text-[22px] mb-2">특허 총 4건</div>
                            <p className="text-gray-500 text-[16px] font-medium">특허 등록 2건 + 특허 출원 2건</p>
                        </div>
                        
                        {/* Row 2, Col 2 */}
                        <div className="bg-white border border-gray-200 rounded-[2rem] p-6 shadow-sm flex flex-col items-center text-center group hover:border-blue-200 hover:shadow-md transition-all">
                            <div className="w-16 h-16 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center text-[28px] mb-4 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-book-open"></i>
                            </div>
                            <h3 className="text-gray-400 font-bold text-[16px] uppercase tracking-widest mb-1">학술 근거</h3>
                            <div className="text-gray-900 font-black text-[22px] mb-2">논문 출판 완료</div>
                            <p className="text-gray-500 text-[16px] font-medium">권위 있는 KCI 등재지 학술지 게재</p>
                        </div>
                        
                        {/* Row 2, Col 3 */}
                        <div className="bg-white border text-center border-gray-200 rounded-[2rem] p-6 shadow-sm flex flex-col items-center group hover:border-blue-200 hover:shadow-md transition-all">
                            <div className="w-16 h-16 bg-gray-50 text-blue-600 rounded-full flex items-center justify-center text-[28px] mb-4 group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-coins"></i>
                            </div>
                            <h3 className="text-gray-400 font-bold text-[16px] uppercase tracking-widest mb-1">R&D 투자</h3>
                            <div className="text-gray-900 font-black text-[22px] mb-2">4.8억원 투자</div>
                            <p className="text-gray-500 text-[16px] font-medium">자체 AI 모델 구축 및 데이터 학습 완료</p>
                        </div>
                    </div>
                </FadeIn>

                <FadeIn delay={200}>
                    <GlassCard className="bg-gradient-to-r from-gray-900 to-gray-800 text-white border-0 rounded-[2rem] p-6 shadow-md">
                        <div className="flex flex-col items-center">
                            <div className="text-gray-400 font-bold text-[16px] mb-6 uppercase tracking-widest">
                                필드 테스트 파트너 기관
                            </div>
                            <div className="w-full flex justify-between items-center gap-6 px-8">
                                <div className="bg-gray-800/80 border border-gray-700 py-4 px-6 rounded-2xl flex-1 text-center font-bold text-[16px] text-gray-200 shadow-inner">
                                    대한노인회
                                </div>
                                <div className="bg-gray-800/80 border border-gray-700 py-4 px-6 rounded-2xl flex-1 text-center font-bold text-[16px] text-gray-200 shadow-inner">
                                    강북구가족센터
                                </div>
                                <div className="bg-gray-800/80 border border-gray-700 py-4 px-6 rounded-2xl flex-1 text-center font-bold text-[16px] text-gray-200 shadow-inner">
                                    길음복지관
                                </div>
                                <div className="bg-gray-800/80 border border-gray-700 py-4 px-6 rounded-2xl flex-1 text-center font-bold text-[16px] text-gray-200 shadow-inner">
                                    생명의전화
                                </div>
                                <div className="bg-gray-800/80 border border-gray-700 py-4 px-6 rounded-2xl flex-1 text-center font-bold text-[16px] text-gray-200 shadow-inner word-keep">
                                    강북구노인복지관
                                </div>
                            </div>
                        </div>
                    </GlassCard>
                </FadeIn>
            </div>
        </SectionWrapper>
    );
};
