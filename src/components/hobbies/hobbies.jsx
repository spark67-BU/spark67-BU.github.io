import ph from '../../assets/ph.png'
import eveOnline from '../../assets/eveonlinelogo.png'
import wowSOD from '../../assets/wowsodfavicon.png'
import wowForever from '../../assets/wowforever.webp'
import abi  from '../../assets/abilogo.png'
import minecraftLogo from '../../assets/minecraftlogo.png'
import ax from "../../assets/ax2023.jpg"
import aboston from "../../assets/animeboston2024.jpg"
import anyc from "../../assets/animenyc2024.jpg"
import twitchcon from "../../assets/twitchcon2024.jpg"
export default function Hobbies() {

    return (
        <>
        <h1>What Do I Like To Do In My Free Time?</h1>

    <div className="Hobbies">
  <div id="hobbyNav">
    <a href="#videogames">Video Games |</a>
    <a href="#travel">Travel |</a>
    <a href="#photography">Photography</a>
  </div>
  <section className="videogames" id="videogames">
    <h2>Video Games!</h2>
    <p>Since 2004, I have been a avid enjoyer of video games!</p>
    <div className="gamingArticle" id="worldofwarcraft">
      <div className="multiLogo">
        <a href="https://worldofwarcraft.blizzard.com/en-us/classic1x/us/armory/character/wild-growth/yenneferven">
          <img
            className="wowicon"
            alt="World Of Warcraft Season of Discovery Logo"
            src={wowSOD}
          />
        </a>
        <a href="https://worldofwarcraft.blizzard.com/en-us/forever/us/armory/character/trauma-rescue">
          <img
            className="wowicon"
            alt="World of Warcraft Forever Logo"
            src={wowForever}
          />
        </a>
      </div>
      <article>
        <h3 className="gamingArticleHeader" id="WoWHeader">
          World of Warcraft
        </h3>
        <p>
          I inherited a love of the Blizzard title "World of Warcraft" from my
          parents, who played the original release of the MMORPG during 2004. I
          am currently enjoying the new release of WoW:Forever!
        </p>
      </article>
    </div>
    <div className="gamingArticle" id="EVEOnline">
      <div className="multiLogo">
        <img alt="Eve Online logo" src={eveOnline} loading="lazy" />
        <img
          alt="Logo of the in-game alliance Pandemic Horde"
          src={ph} loading="lazy"
        />
      </div>
      <article>
        <h3 className="gamingArticleHeader" id="EvEHeader">
          EVE Online
        </h3>
        <p>
          During my final two years of college, I was heavily immersed in the
          Eve Online world! This sci-fi MMO has you piloting countless different
          kinds of spaceships in a variety of playstyles.
        </p>
        <p>
          During my time, I took part in the Guiness World Record breaking
          Battle of FWST-8!{" "}
        </p>
        <a href="https://www.guinnessworldrecords.com/news/2020/10/eve-onlines-record-breaking-fury-at-fwst-8">
          Fury at FWST-8
        </a>
      </article>
    </div>
    <div className="gamingArticle" id="planetside2">
      <img alt="Arena Breakout:Infinite logo" src={abi} loading="lazy" />
      <article>
        <h3 className="gamingArticleHeader" id="ArenaBreakoutInfinite">
          Arena Breakout Infinite
        </h3>
        <p>
          One of my favorite extraction shooter games, this game has you in a
          team of up to three other players with one goal: extract with as much
          loot as possible!
        </p>
      </article>
    </div>
    <div className="gamingArticle" id="minecraft">
      <img alt="Minecraft logo" src={minecraftLogo} loading="lazy" />
      <article>
        <h3 className="gamingArticleHeader" id="minecraftHeader">
          Minecraft
        </h3>
        <p>
          At the start of high school, I started to play minecraft. It is a
          timeless classic, and has infinit replay value with modpack additions!
        </p>
      </article>
    </div>
  </section>
  <section id="travel">
    <h2>Travelling!</h2>
    <p>
      When time allows, I like to travel, mainly to attend anime conventions.
      Here are some of the conventions I have been to:
    </p>
    <div className="travel-grid-container">
      <article className="travelcard">
        <img className="travelConLogo" loading="lazy" src={ax} alt="Anime Expo logo"/>
        <h3>Anime Expo</h3>
        <h4>Los Angeles, California</h4>
        <p>
          Anime Expo was the first major anime convention I travelled for! It is
          the most well-known anime convention in North America, but also the
          most crowded.
        </p>
      </article>
      <article className="travelcard">
        <img className="travelConLogo" loading="lazy" src={aboston} alt="Anime Boston logo" />
        <h3>Anime Boston</h3>
        <h4>Boston, Massachusetts</h4>
        <p>
          Anime Boston is a medium sized anime convention in downtown Boston.
          Thankfully, it was more accessible and had better access to public
          transit!
        </p>
      </article>
      <article className="travelcard">
        <img className="travelConLogo" loading="lazy" src={anyc} alt="anime nyc logo" />
        <h3>Anime NYC</h3>
        <h4>New York City, New York</h4>
        <p>
          Anime NYC was my favorite anime convention to travel for. Slightly
          smaller than AX, it still had great production value and exhibits! And
          there was always a lot of things to do outside of the convention.
        </p>
      </article>
      <article className="travelcard">
        <img className="travelConLogo" loading="lazy" src={twitchcon} alt="twitch con logo" />
        <h3>Twitch Con</h3>
        <h4>San Diego, California</h4>
        <p>
          While not a anime convention, it was still a great event to visit,
          with great artists and chances to meet people I watch regularly in the
          livestreaming space!
        </p>
      </article>
    </div>
  </section>
  <section id="photography">
    <h2>Photography!</h2>
    <p>You can see more of my photography works here:</p>
    <a href="../photoGallery.html">Photo Gallery</a>
  </section>
</div>
</>
    )
}