gsap.registerPlugin(SplitText,ScrollTrigger);

const myText = new SplitText(".greetings h1", { type: "chars" });

let tl = gsap.timeline()

tl.from(myText.chars, {
    y: 200,
    stagger: 0.05,
    duration: 1.2,
    delay: 0.5,
    ease: "power2.out"
});

tl.from(".rot",{
    x:-1000,
    opacity:0,
    duration:0.5
},"<")

tl.from(".rot",{
    rotate:"90deg",
    delay:1,
    repeat:-1,
    duration:1,
    repeatDelay:1
})

tl.from(".info",{
    width:0,
    transformOrigin: "center",
    duration:2,
},"<")

tl.from(".marquee h1",{
    y:50,
    duration:1
},"<")

tl.from(".info h1",{
    opacity:0,
    delay:1,
    stagger:0.5
})

gsap.to(".marquee h1",{
    delay:1,
    xPercent:-100,
    repeat:-1,
    duration:4,
    ease:"linear"
})

myText.chars.forEach((char,i)=>{
    tl.from(char,{
        rotationX: char.textContent === "i" ? "720deg" : "0deg",
        repeat : -1,
        duration:1,
        repeatDelay:1
    },"<");
});

myText.chars.forEach((char,i)=>{
    tl.to(char,{
        color: char.textContent === "a" ? "orangered" : "#fffce1",
        duration:1,
        yoyo: true,
        repeat : -1,
        repeatDelay:1,
        ease:"power1.inOut",
    },"<");
});

const myHigh = new SplitText(".about h1", { type: "chars" });
const myP = new SplitText(".about p", { type: "chars" });

let hl = gsap.timeline({
    scrollTrigger:{
        trigger:".about",
        start:"top 50%",
        markers:true,
        end: "+=50%",
        scrub:0.5
    }
})

hl.to(myHigh.chars,{
    color: "#fffce1",
    duration: 0.5,
    stagger: 0.1,
    ease: "linear"
},0.1);

hl.to(myP.chars,{
    color: "#fffce1",
    duration: 0.1,
    stagger: 0.1,
    ease: "linear"
});