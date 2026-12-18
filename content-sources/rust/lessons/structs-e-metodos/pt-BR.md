---
title: Structs e métodos
---

:::text
## Definindo uma struct

Uma **struct** agrupa valores relacionados sob um nome, e cada campo tem nome e tipo:

```rust
struct User {
    name: String,
    email: String,
    age: u32,
    active: bool,
}

fn main() {
    let mut user = User {
        name: String::from("Ana"),
        email: String::from("ana@example.com"),
        age: 30,
        active: true,
    };
    user.age += 1;
    println!("{} tem {} anos", user.name, user.age);
}
```

A instância inteira é mutável ou não: **não existe campo mutável isolado**. Se o nome do parâmetro for igual ao do campo, use a forma abreviada (`User { name, email, age, active }`). Para criar uma struct a partir de outra, use `..outra` ao final.

Existem ainda as **structs-tupla** (`struct Point(i32, i32);`), com campos sem nome, e as **structs unitárias** (`struct Marker;`), sem campos.
:::

:::text
## Métodos e funções associadas

Os métodos vivem em um bloco `impl`. O primeiro parâmetro é `self`, que representa a instância e define como ela é usada:

```rust
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn new(width: u32, height: u32) -> Self {
        Self { width, height }
    }

    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn scale(&mut self, factor: u32) {
        self.width *= factor;
        self.height *= factor;
    }

    fn into_square(self) -> Rectangle {
        let side = self.width.max(self.height);
        Rectangle { width: side, height: side }
    }
}

fn main() {
    let mut r = Rectangle::new(3, 4);
    println!("{}", r.area());
    r.scale(2);
    let sq = r.into_square();
    println!("{}", sq.area());
}
```

| Forma | Significado | Quando usar |
|---|---|---|
| `&self` | Empresta para leitura | A maioria dos métodos |
| `&mut self` | Empresta para modificação | Métodos que alteram a instância |
| `self` | **Consome** a instância | Transformações que entregam outro valor |
| Sem `self` | Função associada, chamada com `::` | Construtores como `new` |

`Self` é um apelido para o tipo do bloco `impl`. Não há construtores especiais: por convenção, a função associada `new` cria o valor.

<svg viewBox="0 0 760 230" width="100%" role="img" aria-label="O que cada forma de self faz com a instância."><defs><marker id="ar-self_formas" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" fillOpacity="0.6"/></marker></defs><rect fill="currentColor" fillOpacity="0.12" stroke="#2f9e6f" strokeWidth="2" x="30" y="30" width="200" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="130.0" y="60.0">&amp;self</tspan></text><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="400" y="60.0">lê a instância; ela continua disponível depois</tspan></text><rect fill="currentColor" fillOpacity="0.06" stroke="#e0a000" strokeWidth="2" x="30" y="100" width="200" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="130.0" y="130.0">&amp;mut self</tspan></text><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="400" y="130.0">modifica a instância; exige variável mut</tspan></text><rect fill="currentColor" fillOpacity="0.1" stroke="#d4403f" strokeWidth="2" x="30" y="170" width="200" height="50" rx="6"/><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="130.0" y="200.0">self</tspan></text><text fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle"><tspan x="400" y="200.0">consome a instância; não pode mais ser usada</tspan></text><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="230" y1="55" x2="320" y2="55" markerEnd="url(#ar-self_formas)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="230" y1="125" x2="320" y2="125" markerEnd="url(#ar-self_formas)"/><line stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" fill="none" x1="230" y1="195" x2="320" y2="195" markerEnd="url(#ar-self_formas)"/></svg>

*Figura: O que cada forma de self faz com a instância.*
:::

:::text
## Derivando comportamentos

Para imprimir uma struct com `{:?}` ou compará-la, é preciso que ela **implemente** os traits correspondentes. O atributo `derive` gera essas implementações:

```rust
#[derive(Debug, Clone, PartialEq)]
struct Point {
    x: i32,
    y: i32,
}

fn main() {
    let a = Point { x: 1, y: 2 };
    let b = a.clone();
    println!("{:?} {}", a, a == b); // Point { x: 1, y: 2 } true
}
```

`{:#?}` imprime em formato "bonito", com uma linha por campo. Os traits mais derivados são `Debug`, `Clone`, `Copy`, `PartialEq`, `Eq`, `Hash` e `Default`.
:::

:::solved_exercise Conta bancária simples
Crie a struct `Account` com `balance: i64`, uma função `new` e os métodos `deposit(&mut self, amount: i64)` e `balance(&self) -> i64`.
---resolution---
```rust
struct Account {
    balance: i64,
}

impl Account {
    fn new() -> Self {
        Self { balance: 0 }
    }

    fn deposit(&mut self, amount: i64) {
        self.balance += amount;
    }

    fn balance(&self) -> i64 {
        self.balance
    }
}

fn main() {
    let mut acc = Account::new();
    acc.deposit(50);
    acc.deposit(25);
    println!("{}", acc.balance()); // 75
}
```

`deposit` altera, então usa `&mut self`; a variável em `main` precisa ser `mut`. Um método pode ter o mesmo nome de um campo: `acc.balance()` chama o método e `acc.balance` acessaria o campo.
:::
