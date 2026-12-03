const PHASES=[
["Programming foundations","Months 1–2",["Python fundamentals","Variables and data types","Operators","Conditional statements","Loops","Functions","Recursion","Lists, tuples, sets, dictionaries","Strings","Object-oriented programming","Exception handling","File handling","Time and space complexity","Basic problem-solving"]],
["Data structures and algorithms","Months 2–5",["Arrays","String algorithms","Hash maps","Linked lists","Stacks","Queues","Trees","Binary search trees","Heaps","Graphs","Tries","Sorting","Searching","Binary search","Two pointers","Sliding window","Backtracking","Greedy algorithms","Dynamic programming","Graph algorithms"]],
["Computer science fundamentals","Months 4–6",["Operating systems","DBMS","SQL","Computer networks","OOP concepts","Database design","Concurrency","Memory management","Linux and command line","Git and GitHub"]],
["Software engineering","Months 6–7",["HTML","CSS","JavaScript","React","Backend development","REST APIs","FastAPI and Flask","Node.js fundamentals","Authentication","Databases in applications","Testing","Debugging","Clean code","Software architecture"]],
["System design","Months 7–8",["Low-level design","High-level design","Scalability","Load balancing","Caching","Database sharding","Microservices","Message queues","Distributed systems","API design","System design interview problems"]],
["AI and machine learning","Months 8–10",["Linear algebra","Probability and statistics","NumPy","Pandas","Matplotlib","Scikit-learn","Supervised learning","Unsupervised learning","Feature engineering","Model evaluation","Neural networks","CNNs","RNNs","Transformers","NLP","Computer vision","PyTorch","Hugging Face","LLMs and generative AI","RAG","AI agents","Model deployment","MLOps"]],
["Advanced projects","Months 10–11",["Ship one software project","Ship one AI/ML project","Write tests and README","Deploy publicly","Practise explaining your design"]],
["Company-specific preparation","Months 11–12",["Research target companies","Timed coding rounds","Behavioral stories (STAR)","System design mocks","ML interview mocks","Apply and track applications"]]];

const LESSONS={
"Variables and data types":`## Objectives
Store values, know the basic types, convert between them.
## Concept
A variable is a name that points to a value. Python works out the type from the value. The basic types are int (5), float (2.5), str ("hi"), bool (True) and NoneType (None).
## Example
\`\`\`
age = 23
name = "Asha"
price = 99.5
print(type(age), name + " is " + str(age))
\`\`\`
Line 4 uses str(age) because Python will not join text and a number directly.
## Real use
A shopping cart stores quantity (int), price (float) and product name (str).
## Common mistakes
input() always returns text, so use int(input()) for numbers. Names are case sensitive.
## Practice
1. Swap two variables in one line. 2. Convert 135 minutes into hours and minutes.
## Interview question
Are Python variables boxes holding values, or references to objects?
## Assignment
Write a program that takes a monthly salary and prints the yearly amount.
## Revision
Dynamic typing, references, type(), int(), str(), float().`,
"Conditional statements":`## Objectives
Make a program choose between paths.
## Concept
if runs a block when a condition is True. elif checks another condition. else covers the rest. Indentation defines the block.
## Example
\`\`\`
marks = 72
if marks >= 75:
    grade = "A"
elif marks >= 60:
    grade = "B"
else:
    grade = "C"
print(grade)
\`\`\`
Python checks from the top and stops at the first True condition, so this prints B.
## Real use
Login checks, discount rules, input validation.
## Common mistakes
Using = instead of ==. Putting the broadest condition first.
## Practice
1. Check whether a number is even. 2. Find the largest of three numbers without max().
## Interview question
Which values does Python treat as False?
## Assignment
Write a leap year checker.
## Revision
if / elif / else, and / or / not, truthiness.`,
"Loops":`## Objectives
Repeat work with for and while.
## Concept
for walks through a sequence. while repeats as long as a condition stays True. break leaves the loop and continue skips to the next round.
## Example
\`\`\`
total = 0
for n in range(1, 6):
    total += n
print(total)
\`\`\`
range(1, 6) produces 1 to 5. total ends at 15.
## Real use
Processing every row in a file or every item in an order.
## Common mistakes
Off-by-one errors with range. Forgetting to change the while condition.
## Practice
1. Print a multiplication table. 2. Count the digits of a number.
## Interview question
What is the time complexity of two nested loops over n items?
## Assignment
Print all primes below 100.
## Revision
range(start, stop, step), break, continue, O(n) and O(n²).`};

const PROBLEMS=[
{id:"sum-even",t:"Sum of even numbers",d:"Easy",tag:"Loops",fn:"sum_even",sig:"nums",q:"Return the sum of all even integers in the list nums.",c:"0 ≤ len(nums) ≤ 10⁴",show:[[[[1,2,3,4]],6],[[[7,9]],0]],hide:[[[[]],0],[[[-2,-3,10]],8]],h:["Use the % operator to test for even.","Keep a running total starting at 0.","Loop over nums and add x when x % 2 == 0."],sol:"def sum_even(nums):\n    return sum(x for x in nums if x % 2 == 0)",cx:"O(n) time, O(1) space",sim:"count-vowels"},
{id:"count-vowels",t:"Count the vowels",d:"Easy",tag:"Strings",fn:"count_vowels",sig:"s",q:"Return how many characters in s are vowels (a, e, i, o, u), in either case.",c:"0 ≤ len(s) ≤ 10⁴",show:[[["hello"],2],[["SKY"],0]],hide:[[[""],0],[["AEiou xyz"],5]],h:["Lowercase the string first.","Use the in operator against \"aeiou\".","Add 1 for each matching character."],sol:"def count_vowels(s):\n    return sum(1 for ch in s.lower() if ch in 'aeiou')",cx:"O(n) time, O(1) space",sim:"anagram"},
{id:"two-sum",t:"Pair with a target sum",d:"Easy",tag:"Hash maps",fn:"pair_sum",sig:"nums, target",q:"Return indices [i, j] with i < j where nums[i] + nums[j] == target. Exactly one such pair exists.",c:"2 ≤ len(nums) ≤ 10⁴",show:[[[[2,7,11,15],9],[0,1]],[[[3,2,4],6],[1,2]]],hide:[[[[3,3],6],[0,1]],[[[-1,5,8,1],0],[0,3]]],h:["For each x, which other value do you need?","A dictionary can remember values already seen and their index.","Check target - x in the dictionary before storing x."],sol:"def pair_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen:\n            return [seen[target - x], i]\n        seen[x] = i",cx:"O(n) time, O(n) space",sim:"anagram"},
{id:"anagram",t:"Same letters",d:"Easy",tag:"Hash maps",fn:"is_anagram",sig:"a, b",q:"Return True if string b is a rearrangement of string a.",c:"Lowercase letters only",show:[[["listen","silent"],true],[["rat","car"],false]],hide:[[["",""],true],[["aab","abb"],false]],h:["Different lengths can never match.","Count each letter.","Compare the two count dictionaries."],sol:"def is_anagram(a, b):\n    return sorted(a) == sorted(b)",cx:"O(n log n) with sorting; counting gives O(n)",sim:"two-sum"},
{id:"brackets",t:"Balanced brackets",d:"Easy",tag:"Stacks",fn:"is_balanced",sig:"s",q:"s contains only ()[]{}. Return True if every bracket closes in the correct order.",c:"0 ≤ len(s) ≤ 10⁴",show:[[["([]{})"],true],[["(]"],false]],hide:[[[""],true],[["(("],false],[["]"],false]],h:["The last bracket opened must close first.","Push opening brackets on a stack.","On a closing bracket the stack top must match, and the stack must end empty."],sol:"def is_balanced(s):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    st = []\n    for ch in s:\n        if ch in pairs:\n            if not st or st.pop() != pairs[ch]:\n                return False\n        else:\n            st.append(ch)\n    return not st",cx:"O(n) time, O(n) space",sim:"longest-unique"},
{id:"bsearch",t:"Binary search",d:"Easy",tag:"Binary search",fn:"search",sig:"nums, target",q:"nums is sorted and has distinct values. Return the index of target, or -1. Aim for O(log n).",c:"0 ≤ len(nums) ≤ 10⁵",show:[[[[1,3,5,7,9],7],3],[[[1,3,5],2],-1]],hide:[[[[],1],-1],[[[4],4],0],[[[1,2,3,4,5,6],1],0]],h:["Keep a low and a high boundary.","Compare the middle value with target.","Move low to mid+1 or high to mid-1 until they cross."],sol:"def search(nums, target):\n    lo, hi = 0, len(nums) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1",cx:"O(log n) time, O(1) space",sim:"two-sum"},
{id:"longest-unique",t:"Longest run without repeats",d:"Medium",tag:"Sliding window",fn:"longest_unique",sig:"s",q:"Return the length of the longest substring of s with no repeated character.",c:"0 ≤ len(s) ≤ 5·10⁴",show:[[["abcabcbb"],3],[["bbbb"],1]],hide:[[[""],0],[["abba"],2],[["pwwkew"],3]],h:["Maintain a window with all-unique characters.","Remember the last index of each character.","Move the left edge past the previous copy, never backwards."],sol:"def longest_unique(s):\n    last = {}\n    left = best = 0\n    for i, ch in enumerate(s):\n        if ch in last and last[ch] >= left:\n            left = last[ch] + 1\n        last[ch] = i\n        best = max(best, i - left + 1)\n    return best",cx:"O(n) time, O(k) space",sim:"brackets"},
{id:"max-subarray",t:"Best contiguous sum",d:"Medium",tag:"Dynamic programming",fn:"max_sum",sig:"nums",q:"Return the largest sum of any non-empty contiguous part of nums.",c:"1 ≤ len(nums) ≤ 10⁵",show:[[[[-2,1,-3,4,-1,2,1,-5,4]],6],[[[5]],5]],hide:[[[[-3,-1,-2]],-1],[[[1,2,3]],6]],h:["What is the best sum ending exactly at position i?","Either extend the previous run or start fresh at x.","Track current and best values."],sol:"def max_sum(nums):\n    cur = best = nums[0]\n    for x in nums[1:]:\n        cur = max(x, cur + x)\n        best = max(best, cur)\n    return best",cx:"O(n) time, O(1) space",sim:"climb"},
{id:"climb",t:"Ways to climb stairs",d:"Medium",tag:"Dynamic programming",fn:"climb",sig:"n",q:"You climb n steps, taking 1, 2 or 3 at a time. Return the number of different ways.",c:"1 ≤ n ≤ 35",show:[[[3],4],[[4],7]],hide:[[[1],1],[[10],274],[[30],53798080]],h:["The last move was 1, 2 or 3 steps.","ways(n) is the sum of the three previous answers.","Build upward with three variables instead of recursion."],sol:"def climb(n):\n    a, b, c = 0, 0, 1\n    for _ in range(n):\n        a, b, c = b, c, a + b + c\n    return c",cx:"O(n) time, O(1) space",sim:"max-subarray"},
{id:"trap",t:"Collected rainwater",d:"Hard",tag:"Two pointers",fn:"trapped",sig:"h",q:"h lists wall heights of width 1. Return how many units of water stay trapped after rain.",c:"0 ≤ len(h) ≤ 2·10⁴",show:[[[[3,0,2,0,4]],7],[[[1,2,3]],0]],hide:[[[[]],0],[[[4,2,0,3,2,5]],9]],h:["Water above a bar depends on the tallest wall on each side.","The smaller side maximum decides the level.","Move two pointers inward, always advancing the lower side."],sol:"def trapped(h):\n    l, r = 0, len(h) - 1\n    lm = rm = total = 0\n    while l < r:\n        if h[l] < h[r]:\n            lm = max(lm, h[l])\n            total += lm - h[l]\n            l += 1\n        else:\n            rm = max(rm, h[r])\n            total += rm - h[r]\n            r -= 1\n    return total",cx:"O(n) time, O(1) space",sim:"longest-unique"}];

// [topic, question, correct, wrong, wrong, wrong, explanation]
const BANK=[
["Python","What does type(3/1) return?","float","int","str","complex","/ always produces a float."],
["Python","Which type is immutable?","tuple","list","dict","set","Tuples cannot be changed after creation."],
["Python","len({1,1,2}) is","2","3","1","An error","Sets drop duplicates."],
["Python","What does [1,2,3][-1] give?","3","1","-1","An error","Negative indices count from the end."],
["Python","A function with no return statement returns","None","0","False","An empty string","Python returns None implicitly."],
["Python","Which block always runs?","finally","except","else","try only on success","finally runs with or without an exception."],
["DSA","Average lookup time in a hash map","O(1)","O(n)","O(log n)","O(n²)","Hashing jumps to the bucket directly."],
["DSA","Which structure is first in, first out?","Queue","Stack","Heap","Tree","Queues serve in arrival order."],
["DSA","Binary search requires the data to be","sorted","unique","numeric","stored in a tree","Halving only works on ordered data."],
["DSA","Worst case of quicksort","O(n²)","O(n log n)","O(n)","O(log n)","Bad pivots give very uneven splits."],
["DSA","In-order traversal of a binary search tree yields","values in sorted order","level order","reverse insertion order","random order","Left, node, right follows BST ordering."],
["DSA","Best structure to repeatedly take the smallest item","Min-heap","Stack","Linked list","Hash set","A heap pops the minimum in O(log n)."],
["DSA","BFS on a graph typically uses","a queue","a stack","a heap","recursion only","The queue processes nodes level by level."],
["CS","A process differs from a thread because processes","have separate memory spaces","share one stack","cannot run in parallel","are always faster","Threads of one process share memory."],
["CS","Which is needed for a deadlock?","Circular wait","Preemption","A single resource user","Unlimited resources","Circular wait is one of the four conditions."],
["CS","TCP differs from UDP because TCP","guarantees ordered delivery","has no handshake","has no flow control","is connectionless","TCP is connection-oriented and reliable."],
["CS","HTTP status 404 means","resource not found","server crashed","unauthorised","success","4xx are client errors."],
["CS","git commit does what?","Records staged changes locally","Uploads to GitHub","Deletes a branch","Downloads changes","Uploading needs git push."],
["SQL","Which clause filters grouped results?","HAVING","WHERE","ORDER BY","LIMIT","WHERE filters rows before grouping."],
["SQL","LEFT JOIN returns","all left rows plus matches","only matching rows","all right rows only","a cross product","Unmatched right columns become NULL."],
["SQL","A primary key must be","unique and not null","a number","a foreign key","nullable","It identifies exactly one row."],
["SQL","Indexes mainly","speed up reads at some write cost","reduce storage","speed up every insert","enforce nothing and cost nothing","Each write must update the index."],
["Web","Which method is meant to be idempotent?","PUT","POST","CONNECT","None of them","Repeating a PUT leaves the same state."],
["Web","In JavaScript, === compares","value and type","value only","references only for numbers","type only","It does no type coercion."],
["Web","Passwords should be stored","as salted slow hashes","in plain text","as base64","encrypted with a key in the code","Use bcrypt, scrypt or Argon2."],
["System design","A load balancer mainly","spreads requests across servers","stores sessions permanently","compiles code","replaces a database","It improves capacity and availability."],
["System design","A cache-aside read that misses should","load from the database and fill the cache","return an error","delete the database row","restart the cache","The next read can then hit."],
["System design","Sharding means","splitting data across databases","copying all data to replicas","compressing tables","caching queries","Replication copies, sharding partitions."],
["System design","A message queue helps by","decoupling producers from consumers","removing all latency","guaranteeing no bugs","replacing authentication","Consumers can process at their own pace."],
["ML","High training accuracy but low test accuracy suggests","overfitting","underfitting","a perfect model","too much test data","The model memorised the training set."],
["ML","For rare-disease detection, missing cases is costly. Prioritise","recall","accuracy","training speed","specificity only","Recall measures the share of real positives found."],
["ML","K-means is","unsupervised","supervised","reinforcement learning","a neural network","It uses no labels."],
["ML","The softmax function outputs","values that sum to 1","only 0 or 1","negative numbers","raw logits","It turns logits into a distribution."],
["ML","CNNs work well on images because they","share weights across positions","ignore spatial structure","need no training","use no parameters","Filters detect patterns anywhere."],
["ML","Self-attention lets a transformer","weigh relations between all tokens","process only one token ever","avoid matrix maths","skip training","Each token attends to others."],
["ML","RAG improves LLM answers by","retrieving relevant documents into the prompt","retraining weights on every query","raising temperature","removing the prompt","Retrieval grounds the answer."],
["ML","In PyTorch, optimizer.zero_grad() is needed because gradients","accumulate by default","are never computed","are integers","reset the weights","backward() adds to existing gradients."]];

const MODES=["General SDE","Google-style software engineer","Microsoft-style software engineer","Amazon-style software engineer","AI/ML engineer","Machine learning engineer","Deep learning engineer","System design","HR","Behavioral"];
const OFFLINE_Q=[["Explain the difference between a list and a tuple.","Mutability, hashability, typical use."],["How does a hash map work?","Hash function, buckets, collisions, average O(1)."],["Describe a project you built and one hard bug.","Context, your role, how you isolated it, result."],["What is overfitting and how do you reduce it?","Generalisation gap, more data, regularisation, early stopping."],["Design a URL shortener.","Requirements, API, ID generation, storage, caching, scale."]];

const PROJECTS=[["AI coding assistant","Help learners debug Python.","React, FastAPI, LLM API, PostgreSQL"],["Document search with RAG","Answer questions from your own PDFs with citations.","Python, FastAPI, embeddings, vector database"],["Real-time object detection","Detect objects in a webcam stream.","PyTorch, OpenCV, FastAPI"],["ML deployment platform","Train, version and serve a model.","scikit-learn, FastAPI, Docker, GitHub Actions"],["Distributed URL shortener","Short links that survive heavy traffic.","FastAPI, PostgreSQL, Redis, Docker"],["Scalable chat app","Real-time rooms with history.","React, WebSockets, Redis, PostgreSQL"],["Recommendation system","Suggest items from past behaviour.","Python, pandas, PyTorch, FastAPI"],["Plant disease detection","Classify leaf photos.","PyTorch, transfer learning, OpenCV"]];
const STEPS=["Problem statement","Architecture and schema","Core features","Tests","Deployment","README","Resume bullets","Interview explanation"];
const CAREERS=[["Google","https://www.google.com/about/careers/applications/"],["Microsoft","https://careers.microsoft.com/"],["Amazon","https://www.amazon.jobs/"],["Meta","https://www.metacareers.com/"],["Apple","https://jobs.apple.com/"],["NVIDIA","https://www.nvidia.com/en-us/about-nvidia/careers/"],["Adobe","https://careers.adobe.com/"],["Oracle","https://www.oracle.com/careers/"],["Salesforce","https://careers.salesforce.com/"]];
const BLOCKS=[["concept","Learn a new concept",45,"learn"],["dsa","DSA and coding practice",60,"code"],["cs","Computer science or AI/ML",45,"learn"],["project","Project work",30,"projects"],["interview","Interview questions",20,"interview"],["quiz","Quiz and revision",20,"tests"]];
