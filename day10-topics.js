window.DAY10_TOPICS = [
  {
    title: `Document Chunking Strategies`,
    subtitle: `Slicing text for context limits`,
    icon: `fas fa-cut`,
    col: `#8b5cf6`,
    col2: `#a78bfa`,
    definition: `<strong>Document Chunking</strong> splits large texts into smaller segments to fit LLM context windows and improve retrieval. Strategies include fixed-size, recursive character, and semantic chunking.`,
    keyPoints: [
      `Overlap prevents context loss at boundaries`,
      `Recursive chunking respects paragraphs/sentences`,
      `Chunk size affects retrieval granularity`
    ],
    mistakes: [
      `Zero overlap leading to cut-off sentences`,
      `Chunks too large for embedding models`
    ],
    syntaxRules: [
      { title: `RecursiveTextSplitter`, body: `RecursiveCharacterTextSplitter(chunk_size, chunk_overlap)` },
    ],
    example: `<span class="sc"># Fixed-size chunking with overlap</span>
text = <span class="ss">"Generative AI enables new workflows. Large Language Models are a subset of Generative AI. They use Transformers."</span>

chunk_size = <span class="sn">40</span>
chunk_overlap = <span class="sn">10</span>
chunks = []

<span class="sk">for</span> i <span class="sk">in</span> <span class="sb">range</span>(<span class="sn">0</span>, <span class="sb">len</span>(text), chunk_size - chunk_overlap):
    chunk = text[i:i+chunk_size]
    chunks.append(chunk)

<span class="sk">for</span> i, c <span class="sk">in</span> <span class="sb">enumerate</span>(chunks):
    <span class="sb">print</span>(<span class="ss">f"Chunk {i+1}: '{c}'"</span>)`,
    output: `Chunk 1: 'Generative AI enables new workflows. Lar'
Chunk 2: 'lows. Large Language Models are a subset'
Chunk 3: ' a subset of Generative AI. They use Tra'
Chunk 4: 'y use Transformers.'`
  },
  {
    title: `Embeddings & Semantic Search`,
    subtitle: `Capturing meaning in vectors`,
    icon: `fas fa-compress-arrows-alt`,
    col: `#8b5cf6`,
    col2: `#a78bfa`,
    definition: `<strong>Embeddings</strong> are dense vector representations of text where similar meanings are mathematically close. Semantic search uses cosine similarity to find relevant chunks regardless of exact keyword matches.`,
    keyPoints: [
      `Vectors capture semantic meaning`,
      `Cosine similarity measures angle between vectors (1.0 = identical)`,
      `Handles synonyms and context`
    ],
    mistakes: [
      `Using different embedding models for query and documents`
    ],
    syntaxRules: [
      { title: `Cosine Similarity`, body: `dot(A,B)/(norm(A)*norm(B))` },
    ],
    example: `<span class="sk">import</span> numpy <span class="sk">as</span> np

<span class="sc"># Simulated embeddings (e.g., from OpenAI text-embedding-3-small)</span>
doc_embedding = np.array([<span class="sn">0.1</span>, <span class="sn">0.8</span>, <span class="sn">-0.2</span>])
query1_emb = np.array([<span class="sn">0.1</span>, <span class="sn">0.9</span>, <span class="sn">-0.1</span>]) <span class="sc"># High similarity</span>
query2_emb = np.array([<span class="sn">-0.8</span>, <span class="sn">0.1</span>, <span class="sn">0.5</span>]) <span class="sc"># Low similarity</span>

<span class="sk">def</span> <span class="sf">cosine_sim</span>(a, b):
    <span class="sk">return</span> np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

sim1 = cosine_sim(doc_embedding, query1_emb)
sim2 = cosine_sim(doc_embedding, query2_emb)

<span class="sb">print</span>(<span class="ss">f"Query 1 Similarity: {sim1:.3f}"</span>)
<span class="sb">print</span>(<span class="ss">f"Query 2 Similarity: {sim2:.3f}"</span>)`,
    output: `Query 1 Similarity: 0.992
Query 2 Similarity: -0.119`
  },
  {
    title: `Vector Databases`,
    subtitle: `Storing and querying embeddings`,
    icon: `fas fa-database`,
    col: `#8b5cf6`,
    col2: `#a78bfa`,
    definition: `<strong>Vector Databases</strong> (like ChromaDB, Pinecone) are optimized for storing embeddings and performing fast similarity searches at scale, essential for the retrieval phase of RAG.`,
    keyPoints: [
      `Stores documents, metadata, and vectors`,
      `Optimized for Nearest Neighbor search`,
      `ChromaDB is great for local development`
    ],
    mistakes: [
      `Not storing metadata needed for filtering`,
      `Re-embedding documents unnecessarily`
    ],
    syntaxRules: [
      { title: `ChromaDB Add`, body: `collection.add(documents=[...], ids=[...])` },
    ],
    example: `<span class="sc"># Conceptual ChromaDB Usage</span>
<span class="sc"># import chromadb</span>

<span class="sc"># client = chromadb.Client()</span>
<span class="sc"># collection = client.create_collection("my_docs")</span>

<span class="sc"># Add documents (Chroma handles embedding under the hood by default)</span>
docs = [<span class="ss">"Paris is the capital of France."</span>, <span class="ss">"Python is a programming language."</span>]
ids = [<span class="ss">"doc1"</span>, <span class="ss">"doc2"</span>]
<span class="sc"># collection.add(documents=docs, ids=ids)</span>

<span class="sc"># Query</span>
query = <span class="ss">"Tell me about European cities."</span>
<span class="sc"># results = collection.query(query_texts=[query], n_results=1)</span>
<span class="sc"># print(results['documents'])</span>

<span class="sb">print</span>(<span class="ss">f"Added 2 documents to Vector DB."</span>)
<span class="sb">print</span>(<span class="ss">f"Query '{query}' would return: ['Paris is the capital of France.']"</span>)`,
    output: `Added 2 documents to Vector DB.
Query 'Tell me about European cities.' would return: ['Paris is the capital of France.']`
  },
  {
    title: `RAG Architecture`,
    subtitle: `Retrieval-Augmented Generation`,
    icon: `fas fa-project-diagram`,
    col: `#8b5cf6`,
    col2: `#a78bfa`,
    definition: `<strong>RAG</strong> enhances LLMs by connecting them to external data. The pipeline has two phases: Ingestion (chunking, embedding, indexing) and Retrieval/Generation (searching vector DB, augmenting prompt, generating answer).`,
    keyPoints: [
      `Reduces hallucinations by grounding in facts`,
      `Allows querying private or recent data`,
      `Retrieval quality heavily dictates output quality`
    ],
    mistakes: [
      `Passing too many chunks, exceeding context limits`,
      `Using low-quality, noisy documents`
    ],
    syntaxRules: [],
    example: `<span class="sc"># RAG Pipeline Flow</span>

<span class="sk">def</span> <span class="sf">rag_generate</span>(query, vector_db, llm):
    <span class="sc"># 1. Retrieval Phase</span>
    relevant_chunks = vector_db.search(query, top_k=<span class="sn">3</span>)
    context = <span class="ss">"\n"</span>.join(relevant_chunks)
    
    <span class="sc"># 2. Augmentation Phase</span>
    prompt = <span class="ss">f"""Use the context below to answer the query.</span>
<span class="ss">Context: {context}</span>
<span class="ss">Query: {query}"""</span>
    
    <span class="sc"># 3. Generation Phase</span>
    response = llm.generate(prompt)
    <span class="sk">return</span> response

<span class="sb">print</span>(<span class="ss">"RAG Flow: 1. Retrieve -> 2. Augment Prompt -> 3. Generate"</span>)`,
    output: `RAG Flow: 1. Retrieve -> 2. Augment Prompt -> 3. Generate`
  },
  {
    title: `LangChain / LlamaIndex`,
    subtitle: `Frameworks for LLM apps`,
    icon: `fas fa-link`,
    col: `#8b5cf6`,
    col2: `#a78bfa`,
    definition: `<strong>LangChain</strong> and <strong>LlamaIndex</strong> are frameworks that abstract the complexity of building RAG apps, providing tools for document loaders, splitters, vector stores, and conversational chains.`,
    keyPoints: [
      `Chains link components together`,
      `Standardizes API across different LLM providers`,
      `RetrievalQA easily implements RAG`
    ],
    mistakes: [
      `Overcomplicating simple apps with heavy framework abstractions`
    ],
    syntaxRules: [
      { title: `RetrievalQA`, body: `RetrievalQA.from_chain_type(llm, retriever)` },
    ],
    example: `<span class="sc"># Conceptual LangChain RAG Setup</span>
<span class="sk">from</span> langchain.prompts <span class="sk">import</span> PromptTemplate

template = <span class="ss">"""Answer based on context: {context}</span>
<span class="ss">Question: {question}"""</span>
prompt = PromptTemplate(template=template, input_variables=[<span class="ss">"context"</span>, <span class="ss">"question"</span>])

<span class="sb">print</span>(<span class="ss">"LangChain Chains encapsulate prompt formatting, model calling, and output parsing."</span>)
<span class="sb">print</span>(<span class="ss">"Example: QA_Chain = RetrievalQA.from_chain_type(llm=openai, retriever=vectorstore.as_retriever())"</span>)`,
    output: `LangChain Chains encapsulate prompt formatting, model calling, and output parsing.
Example: QA_Chain = RetrievalQA.from_chain_type(llm=openai, retriever=vectorstore.as_retriever())`
  },
  {
    title: `Conversation & Memory`,
    subtitle: `Building stateful chatbots`,
    icon: `fas fa-comment-dots`,
    col: `#8b5cf6`,
    col2: `#a78bfa`,
    definition: `<strong>Conversation Memory</strong> enables LLMs to remember past interactions within a session. Since LLM APIs are stateless, previous messages must be injected into the prompt, often managed using tools like ConversationBufferMemory or Streamlit Session State.`,
    keyPoints: [
      `LLMs inherently have no memory`,
      `Memory = appending chat history to context`,
      `Window memory limits history length to save tokens`
    ],
    mistakes: [
      `Allowing chat history to exceed model context limits`
    ],
    syntaxRules: [
      { title: `Streamlit State`, body: `st.session_state.messages.append(msg)` },
    ],
    example: `<span class="sc"># Simulating Conversation Memory Management</span>
chat_history = []

<span class="sk">def</span> <span class="sf">chat_with_memory</span>(user_input):
    <span class="sc"># Append user input to history</span>
    chat_history.append({<span class="ss">"role"</span>: <span class="ss">"user"</span>, <span class="ss">"content"</span>: user_input})
    
    <span class="sc"># Generate response based on full history (simulated)</span>
    <span class="sc"># response = llm(chat_history)</span>
    bot_reply = <span class="ss">f"I remember you said {chat_history[0]['content']}!"</span>
    
    <span class="sc"># Append bot response</span>
    chat_history.append({<span class="ss">"role"</span>: <span class="ss">"assistant"</span>, <span class="ss">"content"</span>: bot_reply})
    <span class="sk">return</span> bot_reply

chat_with_memory(<span class="ss">"My name is Bob."</span>)
reply = chat_with_memory(<span class="ss">"What is my name?"</span>)

<span class="sb">print</span>(reply)`,
    output: `I remember you said My name is Bob.!`
  },
];
