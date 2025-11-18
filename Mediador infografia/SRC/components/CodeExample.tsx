import React from 'react';

const CodeExample = () => {
    const code = `
<span class="code-comment">// Interfaz del Mediador</span>
<span class="code-keyword">interface</span> <span class="code-class">ChatMediator</span> {
  <span class="code-method">sendMessage</span>(<span class="code-variable">msg</span>: <span class="code-class">string</span>, <span class="code-variable">user</span>: <span class="code-class">User</span>): <span class="code-class">void</span>;
}

<span class="code-comment">// Componente (Colleague)</span>
<span class="code-keyword">class</span> <span class="code-class">User</span> {
  <span class="code-keyword">protected</span> <span class="code-variable">mediator</span>: <span class="code-class">ChatMediator</span>;
  <span class="code-keyword">public</span> <span class="code-variable">name</span>: <span class="code-class">string</span>;

  <span class="code-keyword">constructor</span>(<span class="code-variable">name</span>: <span class="code-class">string</span>, <span class="code-variable">mediator</span>: <span class="code-class">ChatMediator</span>) {
    <span class="code-keyword">this</span>.<span class="code-variable">name</span> = <span class="code-variable">name</span>;
    <span class="code-keyword">this</span>.<span class="code-variable">mediator</span> = <span class="code-variable">mediator</span>;
  }

  <span class="code-keyword">public</span> <span class="code-method">send</span>(<span class="code-variable">message</span>: <span class="code-class">string</span>): <span class="code-class">void</span> {
    <span class="code-variable">console</span>.<span class="code-method">log</span>(\`<span class="code-variable">\${<span class="code-keyword">this</span>.<span class="code-variable">name</span>}</span>: envía <span class="code-string">'\${<span class="code-variable">message</span>}'</span>\`);
    <span class="code-keyword">this</span>.<span class="code-variable">mediator</span>.<span class="code-method">sendMessage</span>(<span class="code-variable">message</span>, <span class="code-keyword">this</span>);
  }

  <span class="code-keyword">public</span> <span class="code-method">receive</span>(<span class="code-variable">message</span>: <span class="code-class">string</span>): <span class="code-class">void</span> {
    <span class="code-variable">console</span>.<span class="code-method">log</span>(\`<span class="code-variable">\${<span class="code-keyword">this</span>.<span class="code-variable">name</span>}</span>: recibe <span class="code-string">'\${<span class="code-variable">message</span>}'</span>\`);
  }
}

<span class="code-comment">// Mediador Concreto</span>
<span class="code-keyword">class</span> <span class="code-class">ChatRoom</span> <span class="code-keyword">implements</span> <span class="code-class">ChatMediator</span> {
  <span class="code-keyword">private</span> <span class="code-variable">users</span>: <span class="code-class">User</span>[] = [];

  <span class="code-keyword">public</span> <span class="code-method">addUser</span>(<span class="code-variable">user</span>: <span class="code-class">User</span>): <span class="code-class">void</span> {
    <span class="code-keyword">this</span>.<span class="code-variable">users</span>.<span class="code-method">push</span>(<span class="code-variable">user</span>);
  }

  <span class="code-keyword">public</span> <span class="code-method">sendMessage</span>(<span class="code-variable">msg</span>: <span class="code-class">string</span>, <span class="code-variable">sender</span>: <span class="code-class">User</span>): <span class="code-class">void</span> {
    <span class="code-keyword">for</span> (<span class="code-keyword">const</span> <span class="code-variable">user</span> <span class="code-keyword">of</span> <span class="code-keyword">this</span>.<span class="code-variable">users</span>) {
      <span class="code-comment">// El mensaje se envía a todos menos al emisor</span>
      <span class="code-keyword">if</span> (<span class="code-variable">user</span> !== <span class="code-variable">sender</span>) {
        <span class="code-variable">user</span>.<span class="code-method">receive</span>(<span class="code-variable">msg</span>);
      }
    }
  }
}

<span class="code-comment">// Uso del cliente</span>
<span class="code-keyword">const</span> <span class="code-variable">mediator</span> = <span class="code-keyword">new</span> <span class="code-class">ChatRoom</span>();

<span class="code-keyword">const</span> <span class="code-variable">user1</span> = <span class="code-keyword">new</span> <span class="code-class">User</span>(<span class="code-string">'Alice'</span>, <span class="code-variable">mediator</span>);
<span class="code-keyword">const</span> <span class="code-variable">user2</span> = <span class="code-keyword">new</span> <span class="code-class">User</span>(<span class="code-string">'Bob'</span>, <span class="code-variable">mediator</span>);

<span class="code-variable">mediator</span>.<span class="code-method">addUser</span>(<span class="code-variable">user1</span>);
<span class="code-variable">mediator</span>.<span class="code-method">addUser</span>(<span class="code-variable">user2</span>);

<span class="code-variable">user1</span>.<span class="code-method">send</span>(<span class="code-string">'Hola a todos!'</span>);
`;
    return (
        <div className="bg-slate-800 rounded-b-xl shadow-lg overflow-hidden">
             <div className="p-5 flex items-center space-x-4 bg-slate-900">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                <h3 className="text-2xl font-bold text-white">Ejemplo: Sala de Chat (TypeScript)</h3>
            </div>
            <div className="p-6">
                <pre className="bg-slate-900 text-white p-4 rounded-lg overflow-x-auto text-sm">
                    <code dangerouslySetInnerHTML={{ __html: code.trim() }} />
                </pre>
            </div>
        </div>
    );
};

export default CodeExample;