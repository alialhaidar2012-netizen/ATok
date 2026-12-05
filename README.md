ATok

ATok is a lightweight, web-based short-video platform inspired by TikTok. The application is built using vanilla JavaScript, HTML, and CSS, and is powered by a Firebase backend. It allows users to create accounts, upload short videos, and consume a dynamic feed that adapts to their viewing preferences.

Features

The application includes a secure user authentication system using Firebase Authentication, allowing users to register and log in with an email and password. Users can record videos directly via their device's camera or select existing videos from their gallery. The videos are stored efficiently in Firebase Cloud Storage, while the associated metadata, such as the video URL, creator username, and category tags, are stored in Firestore.

A core feature of the platform is the custom recommendation algorithm. This algorithm uses a weighted random selection model to determine which video category to display next. All possible category combinations, such as "fashion.men.shirts", are assigned a base weight. When a user interacts with a video by liking or disliking it, the weight of that specific category combination is adjusted accordingly. Weights for liked categories increase, while weights for disliked categories decrease. The algorithm uses these weights to calculate a random selection, making preferred categories more likely to appear in the user's feed. All weight adjustments are persisted in Firestore, ensuring that the algorithm remembers user preferences across different sessions.

The frontend is built as a single-page application with a mobile-first design. The feed is dynamically generated, fetching and displaying the most recent videos that match the algorithm's current category selection.

Development Notes and Credits

This project was developed with the assistance of AI tools, which were used as a learning companion and a debugging partner. The AI provided support in explaining complex programming concepts, such as recursion and variable scope, and assisted in identifying syntax errors and structural issues in the code. It also helped in reviewing the codebase to improve performance.

The core architecture of the application, the design of the recommendation algorithm, and the final implementation of all features were designed and executed by the project author. Using modern development tools like AI assistants is a conscious choice to accelerate the learning process and build more robust software. This project reflects a commitment to transparency, continuous learning, and the effective use of available technology.
The AI was also used to generate the visual styling and CSS for the application, helping to create a polished and engaging user interface.
