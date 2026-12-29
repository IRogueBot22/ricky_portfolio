const video = (title, driveFileId, sourceAspectRatio = "9 / 16") => ({
  title,
  driveFileId,
  driveUrl: `https://drive.google.com/file/d/${driveFileId}/view`,
  sourceAspectRatio,
});

export const VIDEO_EDITING_CATEGORIES = [
  {
    title: "Commercials & Creatives",
    videos: [
      video("Believe in Your Idea", "1MibdXuMptEf9VeUKaCZZYiwSQxd9K_2W"),
      video("Don't Care About Opinions", "1xrhNeAqdH9WBL91C4KfP0PJuNNqbIL8F"),
      video("Learn to Say No", "1ZlSU2yLauU-P1aqqZxJmCkuZNoJqjrPp"),
      video("Marathon Event", "1w5tlGNCL6yLsR072BpeI1hTdpJG2uOht"),
      video("Pain Is the Price of Greatness", "1essQHbjr-BcY3iAkDF6QR7SXbCtojP59"),
      video("Sequence 01_2", "1MMNZBLz7kzBorWgOQU-tuuh2bYk1ywwT"),
      video("You're Already There", "14ZQtJvaJZGBFJjxqd553mGCRvwnkPrQZ"),
    ],
  },
  {
    title: "College Club Edits",
    videos: [
      video("CVR TALKIES Trailer", "1w-Yj3MbvgGaMIqqaP_7Rgw8cHx53GVXV", "16 / 9"),
      video("RANGMANCH at HLF Fest", "1cIgVP54YN4Nct9jp9EkwamuWlGKHIuAI"),
    ],
  },
  {
    title: "Film Edits",
    videos: [
      video("Animal Movie Edit", "19YuRE1d_NAIWi2Lo-JVAMNltPXleA4VM"),
      video("Iron Man Edit", "1BSPJhP8wMllHRUVDYEODuyilBxIZ64BC"),
      video("Kakashi Edit", "1o3plDIPCLx2pajZ3RpoKsqXnF-wT2btu"),
      video("Kakashi Ninja Edit", "1kG6MctrNC9OyNwHVO54hTqlc1NexLO0B"),
      video("Prabhas SALAAR Movie Edit", "1Gv20KeKMnFJIY-bW7TB06q_hNNhXeLfX"),
    ],
  },
];
