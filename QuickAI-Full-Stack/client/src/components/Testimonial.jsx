import { assets } from '/src/assets/assets'
import testimonial_1 from '/src/assets/testimonial_1.png'
import testimonial_2 from '/src/assets/testimonial_2.png'

const Testimonial = () => {
    const dummyTestimonialData = [
        {
            image: testimonial_1,
            name: 'Sourav',
            title: 'Lead Architect, TechCorp',
            content: 'The unified inference API allows us to process multimodal models without the typical latency overhead. The SynthOS Core handles state natively, cutting our infra costs by 40%.',
            rating: 5,
        },
        {
            image: testimonial_2,
            name: 'Smarth',
            title: 'Sr. Backend Engineer, DataSync',
            content: 'Scalable asset generation using SDXL and Gemini-2.0 via a single cohesive endpoint completely eliminated our backend orchestration debt. True enterprise reliability.',
            rating: 5,
        },
        {
            image: assets.profile_img_1,
            name: 'Shubham',
            title: 'CTO, AI Solutions',
            content: 'Integrating external AI providers used to be a nightmare of handling rate limits and downtime. SynthUI provides a unified fault-tolerant layer that abstracts it all.',
            rating: 5,
        },
    ]

    return (
        <div className='px-4 sm:px-20 xl:px-32 py-24 relative z-10'>

            {/* Background glowing elements */}
            <div className="absolute right-0 top-10 w-72 h-72 bg-secondary/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

            <div className='text-center mb-16'>
                <div className='inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-secondary/30 text-secondary text-sm font-medium'>
                    System Feedback
                </div>
                <h2 className='text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 drop-shadow-md mb-6'>Trusted by Engineers</h2>
                <p className='text-gray-400 max-w-lg mx-auto text-lg'>Read how teams are leveraging our robust API infrastructure to scale their production intelligence workloads.</p>
            </div>

            <div className='flex flex-wrap gap-6 justify-center mt-12'>
                {dummyTestimonialData.map((testimonial, index) => (
                    <div key={index} className='card-3d group cursor-pointer w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(33%-1.5rem)] max-w-sm'>
                        <div className='card-3d-inner h-full p-8 rounded-2xl glass-panel border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent relative overflow-hidden flex flex-col justify-between'>

                            {/* Inner glow */}
                            <div className='absolute -inset-2 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-300'></div>

                            <div>
                                <div className="flex items-center gap-1 mb-4">
                                    {Array(5).fill(0).map((_, i) => (
                                        <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={i < testimonial.rating ? "currentColor" : "none"} stroke="currentColor" className={`w-4 h-4 ${i < testimonial.rating ? "text-yellow-400" : "text-gray-600"}`}>
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className='text-gray-300 relative z-10 leading-relaxed font-mono text-sm'>" {testimonial.content} "</p>
                            </div>

                            <div>
                                <hr className='my-6 border-white/10' />
                                <div className='flex items-center gap-4 relative z-10'>
                                    <div className='relative'>
                                        <div className='absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur-sm opacity-60'></div>
                                        <img src={testimonial.image} className='w-12 h-12 object-cover rounded-full relative z-10 border-2 border-white/20' alt='' />
                                    </div>
                                    <div>
                                        <h3 className='font-bold text-white'>{testimonial.name}</h3>
                                        <p className='text-xs text-secondary mt-0.5'>{testimonial.title}</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Testimonial