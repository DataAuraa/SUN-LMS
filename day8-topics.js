window.DAY8_TOPICS = [
  {
    title: `Neural Network Fundamentals`,
    subtitle: `The architecture of deep learning models`,
    icon: `fas fa-network-wired`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `A <strong>Neural Network</strong> is a system inspired by the human brain that learns patterns from data. Key components include neurons, activation functions (ReLU, Sigmoid, Softmax), forward passes, and backpropagation for parameter updates using gradient descent.`,
    keyPoints: [
      `Forward Pass computes output`,
      `Activation Functions add non-linearity`,
      `Backpropagation computes gradients`,
      `Gradient Descent optimizes weights`
    ],
    mistakes: [
      `Vanishing gradients with too many Sigmoids`,
      `Incorrect activation for output layer`
    ],
    syntaxRules: [
      { title: `Sigmoid`, body: `1 / (1 + exp(-x))` },
      { title: `ReLU`, body: `max(0, x)` },
    ],
    example: `<span class="sc"># Manual forward pass</span>
<span class="sk">import</span> numpy <span class="sk">as</span> np

<span class="sk">def</span> <span class="sf">relu</span>(x):
    <span class="sk">return</span> np.maximum(<span class="sn">0</span>, x)

<span class="sc"># Inputs and Weights</span>
X = np.array([<span class="sn">1.0</span>, <span class="sn">0.5</span>])
W1 = np.array([[<span class="sn">0.1</span>, <span class="sn">0.2</span>], [<span class="sn">0.3</span>, <span class="sn">0.4</span>]])
W2 = np.array([<span class="sn">0.5</span>, <span class="sn">0.6</span>])

<span class="sc"># Layer 1</span>
z1 = np.dot(X, W1)
a1 = relu(z1)

<span class="sc"># Layer 2</span>
output = np.dot(a1, W2)
<span class="sb">print</span>(<span class="ss">f"Output: {output:.4f}"</span>)`,
    output: `Output: 0.3650`
  },
  {
    title: `Text Preprocessing`,
    subtitle: `Cleaning and preparing text for NLP models`,
    icon: `fas fa-font`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<strong>Text Preprocessing</strong> involves tokenisation, lowercasing, stopword removal, stemming, and lemmatisation to reduce text to a standard format for model input.`,
    keyPoints: [
      `Tokenisation splits text into words`,
      `Lemmatisation provides valid base words`,
      `Stopwords are high-frequency, low-meaning words`
    ],
    mistakes: [
      `Removing stopwords when context matters`,
      `Using stemming which can produce non-words`
    ],
    syntaxRules: [
      { title: `NLTK Word Tokenize`, body: `word_tokenize(text)` },
    ],
    example: `<span class="sc"># Text Preprocessing</span>
<span class="sk">from</span> nltk.tokenize <span class="sk">import</span> word_tokenize
<span class="sk">from</span> nltk.corpus <span class="sk">import</span> stopwords

<span class="sc"># Assume nltk.download('punkt') and nltk.download('stopwords') are run</span>
text = <span class="ss">"The customer service was EXCELLENT, but the food was okay."</span>

<span class="sc"># Lowercasing and tokenization</span>
tokens = word_tokenize(text.lower())

<span class="sc"># Stopword removal</span>
stop_words = <span class="sb">set</span>(stopwords.words(<span class="ss">'english'</span>))
filtered = [w <span class="sk">for</span> w <span class="sk">in</span> tokens <span class="sk">if</span> w.isalnum() <span class="sk">and</span> w <span class="sk">not in</span> stop_words]

<span class="sb">print</span>(<span class="ss">f"Original: {text}"</span>)
<span class="sb">print</span>(<span class="ss">f"Cleaned: {filtered}"</span>)`,
    output: `Original: The customer service was EXCELLENT, but the food was okay.
Cleaned: ['customer', 'service', 'excellent', 'food', 'okay']`
  },
  {
    title: `Text Vectorisation`,
    subtitle: `Converting words to numbers`,
    icon: `fas fa-th-large`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<strong>Text Vectorisation</strong> translates preprocessed text into numerical representations. Techniques like Bag-of-Words and TF-IDF weigh term frequency against document frequency.`,
    keyPoints: [
      `BoW counts frequencies`,
      `TF-IDF highlights unique important words`,
      `Produces sparse matrices`
    ],
    mistakes: [
      `Large vocabulary sizes leading to memory issues`
    ],
    syntaxRules: [
      { title: `TfidfVectorizer`, body: `TfidfVectorizer(max_features=1000)` },
    ],
    example: `<span class="sk">from</span> sklearn.feature_extraction.text <span class="sk">import</span> TfidfVectorizer

docs = [
    <span class="ss">"great product, fast delivery"</span>,
    <span class="ss">"poor quality, terrible service"</span>,
    <span class="ss">"fast delivery, good service"</span>
]

vectorizer = TfidfVectorizer()
tfidf_matrix = vectorizer.fit_transform(docs)

<span class="sc"># Show feature names and scores for document 0</span>
feature_names = vectorizer.get_feature_names_out()
doc0_scores = tfidf_matrix[<span class="sn">0</span>].toarray()[<span class="sn">0</span>]

<span class="sk">for</span> word, score <span class="sk">in</span> <span class="sb">zip</span>(feature_names, doc0_scores):
    <span class="sk">if</span> score > <span class="sn">0</span>:
        <span class="sb">print</span>(<span class="ss">f"{word}: {score:.3f}"</span>)`,
    output: `delivery: 0.509
fast: 0.509
great: 0.669
product: 0.669`
  },
  {
    title: `Transformer Architecture`,
    subtitle: `The foundation of modern NLP`,
    icon: `fas fa-random`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `The <strong>Transformer Architecture</strong> replaced RNNs by using a self-attention mechanism to process entire sequences in parallel. It underlies models like BERT (encoder) and GPT (decoder).`,
    keyPoints: [
      `Self-attention models relationships regardless of distance`,
      `Encoder models context, Decoder generates text`,
      `Pre-training on vast data, Fine-tuning on specific tasks`
    ],
    mistakes: [
      `Confusing BERT (understanding) with GPT (generation)`
    ],
    syntaxRules: [],
    example: `<span class="sc"># Conceptual analogy of self-attention</span>
<span class="sc"># "The animal didn't cross the street because it was too tired."</span>
<span class="sc"># Attention mechanism figures out what "it" refers to.</span>

<span class="sb">print</span>(<span class="ss">"Self-Attention Matrix Intuition:"</span>)
<span class="sb">print</span>(<span class="ss">"Word 'it' heavily attends to 'animal' rather than 'street'."</span>)
<span class="sb">print</span>(<span class="ss">"Parallel processing makes training much faster than RNNs."</span>)`,
    output: `Self-Attention Matrix Intuition:
Word 'it' heavily attends to 'animal' rather than 'street'.
Parallel processing makes training much faster than RNNs.`
  },
  {
    title: `Hugging Face Ecosystem`,
    subtitle: `State-of-the-art NLP made accessible`,
    icon: `fas fa-robot`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `The <strong>Hugging Face Ecosystem</strong> provides open-source libraries (Transformers, Datasets) to load and use pre-trained state-of-the-art models for NLP, vision, and audio tasks via simple APIs.`,
    keyPoints: [
      `Pipeline API for quick inference`,
      `Model Hub hosts thousands of models`,
      `AutoTokenizer handles preprocessing matching the model`
    ],
    mistakes: [
      `Using incorrect tokeniser for a model`
    ],
    syntaxRules: [
      { title: `Pipeline`, body: `pipeline("sentiment-analysis")` },
    ],
    example: `<span class="sk">from</span> transformers <span class="sk">import</span> pipeline

<span class="sc"># Load sentiment analysis pipeline</span>
<span class="sc"># Note: Automatically downloads default model and tokenizer</span>
analyzer = pipeline(<span class="ss">"sentiment-analysis"</span>)

reviews = [
    <span class="ss">"This laptop is incredibly fast and reliable."</span>,
    <span class="ss">"Battery life is terrible, do not recommend."</span>
]

results = analyzer(reviews)

<span class="sk">for</span> review, result <span class="sk">in</span> <span class="sb">zip</span>(reviews, results):
    <span class="sb">print</span>(<span class="ss">f"Review: {review[:20]}..."</span>)
    <span class="sb">print</span>(<span class="ss">f"Sentiment: {result['label']} ({result['score']:.2f})"</span>)`,
    output: `Review: This laptop is incre...
Sentiment: POSITIVE (1.00)
Review: Battery life is terr...
Sentiment: NEGATIVE (1.00)`
  },
  {
    title: `Streamlit App Development`,
    subtitle: `Rapid prototyping for data apps`,
    icon: `fas fa-desktop`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<strong>Streamlit</strong> is a Python library that turns data scripts into shareable web apps in minutes. It handles UI updates automatically upon user interaction.`,
    keyPoints: [
      `No frontend experience needed`,
      `Script runs top-to-bottom on interaction`,
      `st.write(), st.button(), st.text_input()`
    ],
    mistakes: [
      `Executing heavy computations on every interaction without caching`
    ],
    syntaxRules: [
      { title: `Button`, body: `if st.button("Click"): ...` },
    ],
    example: `<span class="sk">import</span> streamlit <span class="sk">as</span> st
<span class="sk">from</span> transformers <span class="sk">import</span> pipeline

st.title(<span class="ss">"Sentiment Analyzer"</span>)

<span class="sc"># Cache model loading to prevent reloading on every interaction</span>
<span class="nd">@st.cache_resource</span>
<span class="sk">def</span> <span class="sf">load_model</span>():
    <span class="sk">return</span> pipeline(<span class="ss">"sentiment-analysis"</span>)

analyzer = load_model()

user_input = st.text_area(<span class="ss">"Enter a review:"</span>)

<span class="sk">if</span> st.button(<span class="ss">"Analyze"</span>):
    <span class="sk">if</span> user_input:
        <span class="sk">with</span> st.spinner(<span class="ss">"Analyzing..."</span>):
            result = analyzer(user_input)[<span class="sn">0</span>]
            st.metric(label=<span class="ss">"Sentiment"</span>, value=result[<span class="ss">'label'</span>])
    <span class="sk">else</span>:
        st.warning(<span class="ss">"Please enter text."</span>)`,
    output: `[Streamlit App Renders on Browser]`
  },
];
