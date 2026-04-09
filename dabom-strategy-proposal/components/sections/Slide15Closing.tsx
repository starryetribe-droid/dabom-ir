import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide15Closing: React.FC = () => {
    return (
        <SectionWrapper id="slide15-closing" className="bg-[#1d1d1f]" pageNumber={15}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10 text-white">
                <FadeIn className="text-center mb-5">
                    <div className="mb-4 inline-block">
                        <span className="bg-blue-600 text-gray-900 p-6 rounded-full text-[16px] font-black tracking-wider uppercase shadow-lg shadow-yellow-500/20">
                            CLOSING · 투자 제안
                        </span>
                    </div>
                    <h2 className="apple-title text-white leading-snug mb-3 word-keep mt-4">
                        다봄에 투자하면, <span className="text-yellow-400">이렇게 됩니다</span>
                    </h2>
                    <p className="text-gray-400 text-[20px] font-medium">
                        TIPS R&D 자금 → AI 고도화 + 임상 확대 + 사업화 — <strong className="text-white font-bold">12개월 내 시리즈 A</strong>
                    </p>
                </FadeIn>

                <div className="grid grid-cols-[1.5fr_1fr] gap-8 w-full max-w-[1200px] mx-auto mt-6">
                    {/* Left: TIPS Matrix */}
                    <FadeIn delay={100} className="flex flex-col h-full">
                        <GlassCard className="bg-gray-800/50 border border-gray-700 rounded-[2rem] shadow-2xl p-0 flex flex-col h-full overflow-hidden backdrop-blur-md">
                            <div className="bg-gray-900/80 p-5 text-center border-b border-gray-700">
                                <h3 className="text-[20px] font-black text-gray-200">TIPS 심사 기준 × 다봄의 답</h3>
                            </div>
                            
                            <div className="flex-1 flex flex-col divide-y divide-gray-700/50">
                                <div className="flex p-5 items-center hover:bg-gray-700/30 transition-colors">
                                    <div className="w-[140px] shrink-0 font-black text-yellow-400 text-[16px]">기술 혁신성</div>
                                    <div className="flex-1 text-gray-300 text-[16px] leading-relaxed word-keep pl-4 border-l border-gray-700 font-medium">
                                        14만건 데이터 + 이중 엔진 AI + 특허 4건 <span className="bg-gray-700 text-yellow-400 px-2 py-0.5 rounded text-[16px] font-bold ml-1">(세계 유일)</span>
                                    </div>
                                </div>
                                <div className="flex p-5 items-center hover:bg-gray-700/30 transition-colors">
                                    <div className="w-[140px] shrink-0 font-black text-yellow-400 text-[16px]">팀 전문성</div>
                                    <div className="flex-1 text-gray-300 text-[16px] leading-relaxed word-keep pl-4 border-l border-gray-700 font-medium">
                                        예일·컬럼비아 교수 + 삼성서울병원 + AI 개발팀
                                    </div>
                                </div>
                                <div className="flex p-5 items-center hover:bg-gray-700/30 transition-colors">
                                    <div className="w-[140px] shrink-0 font-black text-yellow-400 text-[16px]">사업화 가능성</div>
                                    <div className="flex-1 text-gray-300 text-[16px] leading-relaxed word-keep pl-4 border-l border-gray-700 font-medium">
                                        RCT 검증 (우울 40%↓) + 앱 출시 + B2C / B2B2C / B2G 채널
                                    </div>
                                </div>
                                <div className="flex p-5 items-center hover:bg-gray-700/30 transition-colors">
                                    <div className="w-[140px] shrink-0 font-black text-yellow-400 text-[16px]">시장 규모</div>
                                    <div className="flex-1 text-gray-300 text-[16px] leading-relaxed word-keep pl-4 border-l border-gray-700 font-medium">
                                        TAM 800억~1,200억원 + 연 20%+ 구조적 폭풍 성장
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    {/* Right: Vision Focus */}
                    <FadeIn delay={200} className="flex flex-col h-full">
                        <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-[2rem] p-1 shadow-2xl h-full transform hover:scale-[1.02] transition-transform">
                            <div className="bg-gray-900 rounded-[calc(2rem-4px)] w-full h-full flex flex-col items-center justify-center p-10 text-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

                                <div className="relative z-10 w-full mb-4 border-b border-gray-700 pb-8">
                                    <div className="text-yellow-400 font-black text-[24px] mb-3 drop-shadow-md">
                                        우울 40%↓ · 불안 34%↓ · 인지 16%↑
                                    </div>
                                    <div className="text-gray-400 text-[16px] font-bold bg-gray-800/80 inline-block px-5 py-2 rounded-full border border-gray-700">
                                        <i className="fa-solid fa-check text-green-400 mr-2"></i> RCT 임상 검증 완료
                                    </div>
                                </div>

                                <div className="relative z-10 w-full pt-4">
                                    <div className="text-[32px] font-black text-white tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-yellow-100 to-white mb-2">
                                        다봄
                                    </div>
                                    <p className="text-[20px] text-gray-300 font-medium">
                                        모든 나날이 봄이다
                                    </p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
            
            {/* Dark background requires specific footer color mapping if needed, handled globally typically */}
            <div className="absolute bottom-8 left-0 right-0 text-center z-20 pointer-events-none">
                <p className="text-gray-600 text-[16px] font-medium tracking-widest uppercase animate-pulse">Scroll to top</p>
            </div>
        </SectionWrapper>
    );
};
