# GATE Data Science & Artificial Intelligence (DA) — Mock Test 1
**Pattern:** GA (Q1–Q10) + Core (Q11–Q65) | Q1–5, Q11–35: 1 mark | Q6–10, Q36–65: 2 marks
**Total Marks: 100 | Total Questions: 65**

---

## General Aptitude

### Q1–Q5 carry ONE mark each

**Q.1** Extravagance : Frugality :: Arrogance : __________
Choose the word that best fills the blank.
(A) Humility
(B) Pride
(C) Vanity
(D) Confidence

**Q.2** The product of the digits of a three-digit number is 105. The sum of the digits of this number is _____
(A) 13
(B) 14
(C) 15
(D) 16

**Q.3** Which one of the following words does **not** belong with the others?
(A) Guitar
(B) Violin
(C) Sitar
(D) Trumpet

**Q.4** Let $a, b$ be distinct positive real numbers with $a > b > 1$. Let $p = \log_b(a)$ and $q = \log_a(b)$. Which of the following is correct?
(A) $p > q > 0$
(B) $q > p > 0$
(C) $p = q$
(D) $p > 0 > q$

**Q.5** 'Had the flight not been delayed, the team would have reached the venue before the ceremony began.'
Based only on the above sentence, which one of the following statements is true?
(A) The team reached before the ceremony began.
(B) The flight was delayed.
(C) The team missed the ceremony entirely.
(D) The ceremony began after the team arrived.

### Q6–Q10 carry TWO marks each

**Q.6** P is the brother of Q. R is the mother of P. S is the husband of R. T is the daughter of S.
How is T related to Q?
(A) T is the mother of Q
(B) T is the sister of Q
(C) T is the aunt of Q
(D) Cannot be determined

**Q.7** Five integers are picked from 0 to 25, with possible repetitions, such that their mean is 15, median is 20, and they have a single mode of 25.
Ignoring permutations, the number of ways to pick these five integers is _____
(A) 1
(B) 2
(C) 3
(D) 4

**Q.8** A can complete a work in 12 days, B in 15 days. They work together for 4 days, after which A leaves. In how many more days will B alone complete the remaining work?
(A) 5
(B) 6
(C) 7
(D) 8

**Q.9** The number of customers per day ($X$) visiting a store over the past 60 days is shown below. If the store's profit is ₹$500(X-2)$, what is the average profit (in ₹) per day over these 60 days?

| $X$ | Number of days |
|---|---|
| 10 | 15 |
| 12 | 20 |
| 15 | 15 |
| 18 | 10 |

(A) 5,625
(B) 5,000
(C) 6,000
(D) 5,500

**Q.10** Column-I has statements made by Meera; Column-II has responses given by Arjun.

| Column-I | | Column-II |
|---|---|---|
| P. I can't find my keys anywhere. | | 1. I'll do it right now. |
| Q. I have to finish this report by tonight. | | 2. I'll walk you through it. |
| R. I don't understand this new software. | | 3. Let's retrace your steps together. |
| S. I forgot to book the tickets. | | 4. I can help you with part of it. |

Identify the option with the correct match.
(A) P–3; Q–4; R–2; S–1
(B) P–1; Q–2; R–3; S–4
(C) P–4; Q–1; R–2; S–3
(D) P–2; Q–3; R–4; S–1

---

## Data Science & Artificial Intelligence

### Q11–Q35 carry ONE mark each

**Q.11** For a classification problem, PCA is used on a dataset whose covariance matrix is a scalar multiple of the identity matrix. The principal components are:
(A) uniquely determined
(B) not unique; any orthonormal basis is a valid choice
(C) equal to the eigenvectors of the data matrix only
(D) always aligned with the coordinate axes

**Q.12** A dataset has 500 samples, of which 50 are held out for testing. If 5-fold cross-validation is used on the remaining data for model selection, each validation fold contains _____ samples.
(A) 90
(B) 100
(C) 10
(D) 450

**Q.13** Which of the following uninformed search algorithms guarantees an optimal solution (shortest path in number of edges) for an unweighted graph while requiring less memory than Breadth-First Search in the worst case?
(A) Depth First Search
(B) Breadth First Search
(C) Iterative Deepening Search
(D) Depth-Limited Search

**Q.14** Which of the following statements is **NOT** true? (The names of the predicates are intuitive.)
(A) $\forall x \forall y\ Sibling(x,y) \Rightarrow Sibling(y,x)$
(B) $\exists x\ Likes(x, Chocolate) \Rightarrow \neg \forall x\ \neg Likes(x, Chocolate)$
(C) "Every dog is an animal" is equivalent to $\forall x\ Dog(x) \land Animal(x)$
(D) "All birds can fly" is equivalent to $\forall x\ Bird(x) \Rightarrow CanFly(x)$

**Q.15** Consider merge sort on an array of $n$ elements where partitioning always splits the array into sizes $n/3$ and $2n/3$. Assume merge takes linear time. Which recurrence models $T(n)$?
(A) $T(n) = T(n/3) + T(2n/3) + O(n)$
(B) $T(n) = 2T(n/2) + O(n)$
(C) $T(n) = T(n-1) + O(n)$
(D) $T(n) = 3T(n/3) + O(n)$

**Q.16** Consider the given Python program.
```python
def f(x, lst=[]):
    lst.append(x*x)
    return lst
print(f(2))
print(f(3))
print(f(4, []))
print(f(5))
```
Which of the following is the correct output?
(A)
```
[4]
[9]
[16]
[25]
```
(B)
```
[4]
[4, 9]
[16]
[4, 9, 25]
```
(C)
```
[4]
[4, 9]
[4, 9, 16]
[4, 9, 25]
```
(D)
```
[4]
[9]
[4, 9, 16]
[4, 9, 25]
```

**Q.17** Let $R(A,B,C,D,E)$ be a relational schema with functional dependency set $F = \{A \rightarrow BC,\ C \rightarrow D,\ B \rightarrow E\}$. The only candidate key of $R$ is:
(A) A
(B) C
(C) AB
(D) BC

**Q.18** A 3-dimensional data cube shows Sales for each combination of (Year, Country, Category). To view Sales for each combination of (Year, Country, Product), where Product is a lower level than Category, which OLAP operation should be performed?
(A) Roll-up
(B) Drill-down
(C) Slice
(D) Dice

**Q.19** Let $M$ be a randomly chosen non-empty subset of $S = \{1, 2, 3, \dots, 50\}$. Which of the following is the probability that the product of all elements of $M$ is even?
(A) $2^{25}(2^{25}-1)/(2^{50}-1)$
(B) $2^{25}/2^{50}$
(C) $2^{25}(2^{25}-1)/2^{50}$
(D) $1/(2^{50}-1)$

**Q.20** Suppose a computer program provides a non-negative integer-valued random solution to $n_1+n_2+n_3=15$. The probability that all of $n_1, n_2, n_3$ are positive is:
(A) $\binom{12}{2}/\binom{17}{2}$
(B) $\binom{14}{2}/\binom{17}{2}$
(C) $\binom{14}{3}/\binom{17}{3}$
(D) $\binom{12}{1}/\binom{17}{1}$

**Q.21** Let $M = \begin{pmatrix}\cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$ where $\theta = \frac{2\pi}{7}$. Which of the following equals $M^{2023}$?
(A) $M$
(B) $M^2$
(C) $M^{-1}$
(D) $I_2$

**Q.22** Consider $S_1 = \{x = (x_1,x_2,x_3,x_4)^T \in \mathbb{R}^4 \mid x^Tx \le 25\}$. Let $S_2$ be a subspace of $\mathbb{R}^4$ with dimension 3. The volume of $S_1 \cap S_2$ is:
(A) $25\pi$
(B) $500\pi/3$
(C) $125\pi$
(D) $\frac{4}{3}\pi \cdot 25$

**Q.23** Match the Task with the appropriate Algorithm.

| Task | Algorithm |
|---|---|
| T1 – Regression | A1 – Isolation Forest |
| T2 – Dimensionality Reduction | A2 – t-SNE |
| T3 – Anomaly Detection | A3 – LSTM |
| T4 – Sequence Modeling | A4 – Ridge Regression |

(A) T1:A4, T2:A2, T3:A1, T4:A3
(B) T1:A2, T2:A4, T3:A3, T4:A1
(C) T1:A4, T2:A1, T3:A2, T4:A3
(D) T1:A3, T2:A2, T3:A1, T4:A4

**Q.24** If sentence $X$ entails sentence $Y$, and $Y$ is FALSE under some interpretation $I$, then under $I$, $X$ must be:
(A) TRUE
(B) FALSE
(C) Either TRUE or FALSE
(D) Cannot be determined

**Q.25** Consider a Binary Search Tree (BST). Which traversal(s), if given alone (without any other information), is/are sufficient to uniquely reconstruct the BST?
(A) In-order alone
(B) Pre-order alone
(C) Post-order alone
(D) Both (B) and (C) individually suffice

**Q.26** Consider relations $r(A,B)$ and $s(C,D)$, where $A$ is the primary key of $r$, and $C$ is a foreign key of $s$ referencing $A$. Which of the following operations will **NEVER** violate the foreign key constraint? (choose all that apply)
(A) Inserting records into relation $r$
(B) Deleting records from relation $s$
(C) Deleting records from relation $r$
(D) Inserting records into relation $s$

**Q.27** Let $f(x) = x^3 - 6x^2 + 9x$ defined on $[0,4]$. The function has a local maximum at $x = $ ____
(A) 0
(B) 1
(C) 3
(D) 4

**Q.28** Let $Z \sim Normal(\mu=0,\sigma^2=1)$ with pdf $g(z)$, and $W \sim Uniform(-2,2)$ with pdf $h(w)$. Which of the following is correct?
(A) $g(0) > h(0)$
(B) $g(0) < h(0)$
(C) $g(0) = h(0)$
(D) Cannot be determined

**Q.29** Consider that for a supervised learning task, the objective function being minimized is $f_w(x) = wx$, where $x, w \in \mathbb{R}$. SGD with learning rate 0.05 is used. Suppose at the end of iteration $i$, $w = 8.00$. Let $x = 6.00$ be the input for iteration $(i+1)$. The value of $w$ at the end of iteration $(i+1)$ is __________ (Rounded off to two decimal places)

**Q.30** Consider a game tree where MAX starts at the root with three strategies: 1, 2, 3. For each, MIN follows with three strategies: 1, 2, 3, and the game ends. Terminal utility values are:

Branch 1 (MIN options 1,2,3): 4, 9, −2
Branch 2 (MIN options 1,2,3): 3, 7, 10
Branch 3 (MIN options 1,2,3): −5, 6, 2

Both players play optimally. At the root, the best strategy for MAX is __________ (Answer in integer)

**Q.31** Let $A$ be a sorted array containing 2000 distinct integers. A recursive binary search (3-way comparison: equal/less/greater) is performed to find element $y$. The maximum number of comparisons if $y$ is not in $A$ is __________ (Answer in integer)

**Q.32** In a relational database, a B+ Tree Index is to be built on a key field. Node size = 8192 bytes, Node Pointer size = 8 bytes, Search Key size = 14 bytes. The maximum number of Node Pointers in a non-leaf node is __________ (Answer in integer)

**Q.33** The number of bijections $f(\cdot)$ from the set $S=\{1,2,3,4,5\}$ to itself such that $f(f(n)) = n$ for all $n \in S$ is __________ (Answer in integer)

**Q.34** Let $X$ be an exponentially distributed random variable with mean $\lambda (>0)$. If $P(X>4) = 0.40$, then $P(X>8 \mid X>4)$ is __________ (Rounded off to two decimal places)

**Q.35** The value of $\displaystyle\sum_{i=0}^{\infty}\sum_{j=0}^{\infty} 3^{-i}\,4^{-j}$ is __________ (Answer in integer)

---

### Q36–Q65 carry TWO marks each

**Q.36** Let four points in 2-D space be: P1: [1,2], P2: [4,6], P3: [5,1], P4: [2,3]. Hierarchical Agglomerative Clustering uses Manhattan Distance. Which two points will be merged first?
(A) P1, P2
(B) P2, P3
(C) P3, P4
(D) P1, P4

**Q.37** Which of the following statements is true for Lasso Regression?
(A) The regularizer guards against underfitting on training data.
(B) The regularizer of Lasso Regression uses the $L_2$ norm.
(C) Lasso Regression can drive some coefficients exactly to zero, performing feature selection.
(D) Lasso Regression always has a unique closed-form solution like OLS.

**Q.38** Assume a Focused ($C$) person will Achieve ($S$) if the person is also Consistent ($D$), but will not achieve otherwise. Consider the statements:
(i) $C \land S \Leftrightarrow D$
(ii) $C \Rightarrow (S \Leftrightarrow D)$
(iii) $C \Leftrightarrow ((D \Rightarrow S) \lor \neg S)$

Which of the following options is correct?
(A) Both (i) and (ii) are TRUE
(B) Only (ii) is TRUE
(C) Both (ii) and (iii) are TRUE
(D) Only (iii) is TRUE

**Q.39** A recursive function in Python is given.
```python
def mystery(n):
    if n <= 0:
        return 1
    else:
        return mystery(n-1) + mystery(n-2)
```
Consider the function call `mystery(5)`. The total number of function calls (stack activations), including the initial call, is:
(A) 17
(B) 21
(C) 25
(D) 29

**Q.40** Let $G = (V,E)$ be a directed graph (may contain cycles, no self-loops, not necessarily strongly connected). Let $G^R$ be the graph with all edges of $G$ reversed. Which of the following statements must **always** be true, regardless of the structure of $G$?
(A) If $u$ is reachable in DFS of $G$ from $v$, then $u$ is also reachable in BFS of $G^R$ from $v$.
(B) In $G^R$, DFS from $v$ visits the same set of vertices as BFS from $v$ in $G$.
(C) The order of vertices visited in DFS of $G^R$ from $v$ is the reverse of the order visited in BFS of $G$ from $v$.
(D) If $u$ is reachable in BFS of $G$ from $v$, then $v$ is also reachable in DFS of $G^R$ from $u$.

**Q.41** In a B+ Tree where each leaf node holds a maximum of 5 key values, what is the minimum number of key values in a non-root leaf node (to satisfy the at-least-half-full condition)?
(A) 1
(B) 2
(C) 3
(D) 4

**Q.42** Consider relations $X(P,Q,R)$, $Y(P,Q,S)$, and $Z(P,T)$:

$X$: (P1,Q1,R1), (P2,Q2,R2), (P3,Q1,R3)
$Y$: (P1,Q1,5), (P1,Q2,8), (P2,Q1,2), (P3,Q1,9)
$Z$: (P1,T1), (P2,T2), (P3,T3)

Consider the relational algebra expression
$$\Pi_{PRS}\big[(\sigma_{Q=Q1}[X \Join Y]) \Join (\sigma_{S>3}[Y \Join Z])\big]$$

Which of the following is the correct output?
(A) One row (P1, R1, 5)
(B) Two rows (P1, R1, 5) and (P3, R3, 9)
(C) Zero rows
(D) Three rows (P1, R1, 5), (P3, R3, 9), (P2, R2, 2)

**Q.43** Consider concept hierarchies: Year→Month→Day, Country→State→City, Category→Type→Item (each with 3 levels). The total number of possible data cuboids from these hierarchies is:
(A) $4^3$
(B) $3^3$
(C) $3!$
(D) $4!$

**Q.44** Let $X$ and $Y$ be independent random variables. $X \sim Bernoulli(p=0.4)$ and $Y \sim Normal(\mu=0, \sigma^2=225)$. The variance of $(3X-1)Y$ is:
(A) 225
(B) 495
(C) 90
(D) 45

**Q.45** Let $L = \displaystyle\lim_{n\to\infty}\sum_{k=0}^{2n}\frac{e^{-n}n^k}{k!}$. The value of $L$ is:
(A) 0
(B) 0.5
(C) 1.0
(D) $e^{-1}$

**Q.46** Let $\gamma_1,\gamma_2,\gamma_3$ be the eigenvalues of $\begin{pmatrix}1 & 0 & 0\\0 & \cos t & \sin t\\0 & -\sin t & \cos t\end{pmatrix}$, $t \in [-\pi,\pi]$. Which option lists all values of $t$ satisfying $\gamma_1+\gamma_2+\gamma_3 = 1+\sqrt{3}$?
(A) $\{\pi/6, -\pi/6\}$
(B) $\{\pi/3, -\pi/3\}$
(C) $\{\pi/4, -\pi/4\}$
(D) $\{\pi/6, -\pi/3\}$

**Q.47** 25 emails from Sender X and 15 emails from Sender Y were mixed. A classifier predicted the sender of each. Of X's emails, 5 were classified as Y. Of Y's emails, 3 were classified as X. Which of the following statements is/are true?
(A) Accuracy of the classifier is 4/5.
(B) Precision of Class X is higher than Precision of Class Y.
(C) Recall of Class X is higher than Recall of Class Y.
(D) Accuracy of the classifier is 33/40.

**Q.48** Let $P(x)$ be a predicate. Which of the following statements is/are **NOT** valid in first-order logic?
(A) $\exists x\ P(x) \Rightarrow \forall x\ P(x)$
(B) $\forall x\ P(x) \Rightarrow \exists x\ P(x)$
(C) $\exists x\ P(x) \Leftrightarrow \forall x\ P(x)$
(D) $\exists x\ \neg P(x) \Rightarrow \forall x\ \neg P(x)$

**Q.49** Consider sorting $Q = [2, 1, 4, 3, 6, 5]$ in ascending order. Let N1 = total comparisons by (naive, no early-exit) Bubble Sort, N2 = total comparisons by Insertion Sort. Which of the following is/are correct?
(A) N1 = 10, N2 = 5
(B) N1 > N2
(C) Insertion Sort on Q performs exactly 3 shifts
(D) Both Bubble Sort and Insertion Sort on Q will make at least one unnecessary comparison

**Q.50** Consider the given Python program.
```python
def outer():
    y = []
    def inner(v):
        y.append(v*2)
        return y
    return inner
g1 = outer()
g2 = outer()
print(g1(5))    # Line P
print(g2(10))   # Line Q
print(g1(15))   # Line R
print(g2(20))   # Line S
```
Which of the following is/are correct?
(A) g1 and g2 share the same list y
(B) Output of Line Q is [20]
(C) Output of Line R is [10, 30]
(D) Output of Line S is [20, 40]

**Q.51** Consider table `Student(RollNo, Section)`, `RollNo` is primary key, `Section` is NOT NULL. We want `SectionSize` for each student (number of students sharing their section). Which of the following queries is/are correct?

(A)
```sql
SELECT S.RollNo, T.SectionSize
FROM Student AS S, (SELECT Section, COUNT(*) AS SectionSize
                     FROM Student GROUP BY Section) AS T
WHERE S.Section = T.Section
```
(B)
```sql
SELECT RollNo, COUNT(Section) AS SectionSize
FROM Student
GROUP BY RollNo
```
(C)
```sql
SELECT S1.RollNo, COUNT(S2.RollNo) AS SectionSize
FROM Student AS S1, Student AS S2
WHERE S1.Section = S2.Section
GROUP BY S1.RollNo
```
(D)
```sql
SELECT RollNo, (SELECT COUNT(*) FROM Student) AS SectionSize
FROM Student
```

**Q.52** Let $M = I_n - \frac{1}{n}\mathbf{1}\mathbf{1}^T$, where $\mathbf{1}=(1,\dots,1)^T \in \mathbb{R}^n$. Which of the following is/are correct?
(A) $M^T = M$
(B) $M^2 = M$
(C) $Trace(M) = n-1$
(D) $M$ is invertible

**Q.53** Let $X_1,\dots,X_n$ be i.i.d. $Normal(0,4)$. Define $\bar{X} = \frac{1}{n}\sum X_i$. Which of the following is/are correct?
(A) $\sum_{i=1}^n (X_i/2)^2$ follows Chi-square with $n$ degrees of freedom.
(B) $\sum_{i=1}^n (X_i-\bar{X})^2/4$ follows Chi-square with $(n-1)$ degrees of freedom.
(C) $(X_1^2+X_n^2)/4$ follows Chi-square distribution with 3 degrees of freedom.
(D) $(\sqrt{n}\,\bar{X}/2)^2$ follows Chi-square distribution with 1 degree of freedom.

**Q.54** Let $X$ be a discrete-valued random variable with CDF $F(x)$. Which of the following is/are correct?
(A) $F(x)$ is always a positive function.
(B) $F(x)$ is a non-decreasing function.
(C) $F(x)$ has jump discontinuities.
(D) $F(x)$ is a left-continuous function.

**Q.55** Linear Ridge Regression learns $y_{pred} = w^Tx$, $w,x \in \mathbb{R}^2$, using Mean Absolute Error (MAE), with regularizer weight 0.5. At an intermediate step, $w = [2.00, -1.00]^T$. For input $x = [3.00, 1.00]^T$, let $y_{true} = x_1 + x_2$. The value of the overall regularized loss function for this instance is __________ (Rounded off to two decimal places)

**Q.56** A fully-connected feed-forward MLP has 20 neurons in the input layer, two hidden layers with 6 and 4 neurons respectively, and an output layer with 2 neurons. Assume biases are used in all layers except the input layer. The number of learnable parameters is __________ (Answer in integer)

**Q.57** A test for disease D has sensitivity 90% and specificity 85%. Disease prevalence in the population is 20%. If a person tests positive, the probability that they actually have the disease is __________ (Rounded off to two decimal places)

**Q.58** Consider the given Python program.
```python
def fun(L, i=0):
    if i >= len(L)-1:
        return 0
    if L[i] > L[i+1]:
        L[i+1], L[i] = L[i], L[i+1]
        return 1+fun(L, i+1)
    else:
        return fun(L, i+1)

data = [4, 1, 3, 5, 2]
count = 0
for _ in range(len(data)):
    count += fun(data)
print(count)
```
The output of the program is __________ (Answer in integer)

**Q.59** Let relations $X(P,Q,R)$ and $Y(P,S)$ be:

$X$: (P1,Q1,R1), (P2,Q2,R2), (P3,Q3,R3)
$Y$: (P1,20), (P1,25), (P2,30), (P3,5)

Consider the tuple relational calculus expression:
$$\{t \mid t \in X \land \exists z \in X (t[P]=z[P]) \land \exists m \in Y (m[P]=t[P] \land m[S]>15)\}$$

The number of tuples returned is __________ (Answer in integer)

**Q.60** Let `Account` be a relation:

| AccNo | Balance |
|---|---|
| A1 | 3000 |
| A2 | 3000 |
| A3 | 7000 |
| A4 | 12000 |
| A5 | 20000 |
| A6 | 20000 |

```sql
SELECT AccNo FROM Account AS A
WHERE (SELECT COUNT(*) FROM Account AS B WHERE A.Balance < B.Balance)
      >= (SELECT COUNT(*) FROM Account AS C WHERE A.Balance > C.Balance)
```
The number of rows returned by this query is __________ (Answer in integer)

**Q.61** Consider an ER model with entities $E1(A_{11},A_{12},A_{13},A_{14})$ and $E2(A_{21},A_{22},A_{23})$. Let $A_{13}$ be a multi-valued attribute. $A_{11}$ and $A_{21}$ are the primary keys of E1 and E2 respectively. Let R12 be a **one-to-many** relationship (E1 side many, E2 side one), with total participation of E1 and partial participation of E2. The minimum number of relations required to convert the ER model into a relational model (each relation in 3NF) is __________ (Answer in integer)

**Q.62** For a dataset $\{x_1,\dots,x_n\}$, $n=50$, it is known that
$$\frac{1}{1000}\sum_{i=1}^n\sum_{j=1}^n (x_i-x_j)^2 = 49$$
Let $\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$. The value of $\frac{1}{49}\sum_{i=1}^n (x_i-\bar{x})^2$ is __________ (Answer in integer)

**Q.63** Let $X \sim Uniform(-2,2)$. The conditional distribution of $Y$ given $X=x$ is $Uniform(x^2-0.5,\ x^2+0.5)$. The value of $correlation(X,Y)$ is __________ (Answer in integer)

**Q.64** Let $A_{4\times 4}$ be a matrix such that each element follows $Bernoulli(p=0.5)$ independently. The probability that the row-sum of the first row and the column-sum of the second column are both equal to 2 is __________ (Rounded off to two decimal places)

**Q.65** Let $A = \big(I_n - \frac{1}{n}\mathbf{1}\mathbf{1}^T\big)$, where $\mathbf{1}=(1,\dots,1)^T \in \mathbb{R}^n$. The value of $\max_{S} x^TAx$, where $S=\{x \in \mathbb{R}^n \mid x^Tx=1\}$, is __________ (Answer in integer)

---
---

# ANSWER KEY

## General Aptitude
| Q | Answer |
|---|---|
| 1 | A |
| 2 | C |
| 3 | D |
| 4 | A |
| 5 | B |
| 6 | B |
| 7 | C |
| 8 | B |
| 9 | A |
| 10 | A |

## Q11–Q35 (1 mark each)
| Q | Answer | Q | Answer | Q | Answer |
|---|---|---|---|---|---|
| 11 | B | 19 | A | 27 | B |
| 12 | A | 20 | B | 28 | A |
| 13 | C | 21 | D | 29 | 7.70 |
| 14 | C | 22 | B | 30 | 2 |
| 15 | A | 23 | A | 31 | 11 |
| 16 | B | 24 | B | 32 | 373 |
| 17 | A | 25 | D | 33 | 26 |
| 18 | B | 26 | A, B | 34 | 0.40 |
| | | | | 35 | 2 |

**Working notes:**
- Q29: gradient of $wx$ w.r.t. $w$ is $x$; $w_{new}=8.00-0.05(6.00)=7.70$
- Q30: MIN mins per branch = −2, 3, −5; MAX picks max = 3 → strategy **2**
- Q31: $\lceil \log_2(2001) \rceil = 11$
- Q32: $8p+14(p-1)\le 8192 \Rightarrow p \le 373.0 \Rightarrow p=373$
- Q33: Involutions on 5 elements = 26 (known sequence 1,1,2,4,10,26,...)
- Q34: Exponential memorylessness with equal gap (8−4 = 4 = original threshold) ⇒ answer = $P(X>4)=0.40$
- Q35: $\left(\sum_{i=0}^\infty 3^{-i}\right)\left(\sum_{j=0}^\infty 4^{-j}\right) = \frac{3}{2}\times\frac{4}{3}=2$

## Q36–Q65 (2 marks each)
| Q | Answer | Q | Answer | Q | Answer |
|---|---|---|---|---|---|
| 36 | D | 46 | A | 56 | 164 |
| 37 | C | 47 | A, B | 57 | 0.60 |
| 38 | B | 48 | A, C, D | 58 | 5 |
| 39 | C | 49 | B, C, D | 59 | 2 |
| 40 | D | 50 | B, C, D | 60 | 3 |
| 41 | C | 51 | A, C | 61 | 3 |
| 42 | B | 52 | A, B, C | 62 | 10 |
| 43 | A | 53 | A, B, D | 63 | 0 |
| 44 | B | 54 | B, C | 64 | 0.14 |
| 45 | C | 55 | 3.50 | 65 | 1 |

**Working notes:**
- Q36: Manhattan distances: P1P2=7, P1P3=5, P1P4=2, P2P3=6, P2P4=5, P3P4=5 → min is P1–P4
- Q39: $T(n)=1+T(n-1)+T(n-2)$, $T(0)=T(-1)=1 \Rightarrow T(1)=3,T(2)=5,T(3)=9,T(4)=15,T(5)=25$
- Q41: $\lceil 5/2 \rceil = 3$
- Q42: Join gives (P1,Q1,R1,5,T1) and (P3,Q1,R3,9,T3) → project (P,R,S) → 2 rows
- Q44: $E[(3X-1)^2]=2.2$, $Var(Y)=225$; independence ⇒ $Var=2.2\times225=495$
- Q46: $Trace = 1+2\cos t = 1+\sqrt3 \Rightarrow \cos t=\sqrt3/2 \Rightarrow t=\pm\pi/6$
- Q47: Correct=20(X)+12(Y)=32/40=4/5; Precision(X)=20/23≈0.87 > Precision(Y)=12/17≈0.71; Recall(X)=Recall(Y)=0.8 (equal, so C false)
- Q55: $y_{pred}=2(3)-1(1)=5$, $y_{true}=4$, MAE=1; regularizer=$0.5(4+1)=2.5$; total=3.50
- Q56: $(20{\times}6+6)+(6{\times}4+4)+(4{\times}2+2)=126+28+10=164$
- Q57: $P(D|+)=\frac{0.9(0.2)}{0.9(0.2)+0.15(0.8)}=\frac{0.18}{0.30}=0.60$
- Q58: Total swaps across passes = number of inversions in [4,1,3,5,2] = 5
- Q59: Only P1 and P2 have a matching Y-tuple with S>15 (P3's only S=5 fails) → 2 tuples
- Q60: Balances 3000,3000,7000,12000,20000,20000 → rows satisfying condition: A1,A2,A3 → 3
- Q61: 1 (E1 + FK to E2) + 1 (multivalued attribute) + 1 (E2) = 3
- Q62: $2nS/1000=49 \Rightarrow S=490 \Rightarrow S/49=10$
- Q63: $E[XY]=E[X^3]=0$ by symmetry ⇒ correlation = 0
- Q64: Conditioning on shared cell (row1,col2): $P=9/64\approx0.14$
- Q65: Max eigenvalue of the centering/projection matrix $M$ is 1

---
*End of Mock Test 1. Time yourself for 180 minutes to simulate real exam conditions.*
