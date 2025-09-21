# DOM

## 一、Dom的基本介绍

### 1.  什么是Dom

​	文档对象模型，英文全称为Document Object Model，它提供了对文档的结构化的表述，并定义了一种方式可以使从程序中对该结构进行访问，从而改变文档的结构，样式和内容。

D：Document，文档，表示的整个Html的网页文档

O：Object, 对象，将网页的每一部分（标签）转换为每一个对象

M：Model，模型，使用模型来表示对象之间的关系，方便我们获取。

DOM 将文档解析为一个由节点和对象（包含属性和方法的对象）组成的结构集合。简言之，它会将web页面和脚本或程序语言连接起来，让脚本来操作页面，使用js代码将页面的样式，内容，结构修改。

通过一些js的方法来获取标签的对象（documet.getElementById()）,然后调用属性和方法修改原来标签的样式和内容，结构。

### 2. 相关概念

当创建好一个页面并加载到浏览器时，DOM就悄然而生，它会把网页文档（html页面）转换为一个文档对象，主要功能是处理网页内容。

在这个文档对象里，所有的元素呈现出一种层次结构，就是说**除了顶级元素html外，其他所有元素都被包含在另外的元素中**

假如有这么一段html代码：

```html
<html>
      <head>
      		<title>文档标题</title>
      </head>

      <body>
      		<a href=“”>我的链接</a>
      		<h1>我的标题</h1>
      </body>
</html>
```

那么它的树就应该是下面这样的一颗倒长的树。

一颗家谱树，而家谱树本身就是一种模型，其典型用法是表示表示人类家族谱系。

它很容易表明家族成员之间的关系，把复杂的关系简明地表示出来，因此这种模型非常适合表示一份html的文档：

![image-20241202151009802](./assets/image-20241202151009802.png)

- window是浏览器窗口对象，所有东西都被当作是window的子对象

- 文档对象document  是window下的一个属性  代表整个DOM文档对象

- 根元素（root）   html标签

- 文档树(dom树)  以HTML为根节点  形成的一棵倒立的树状结构，我们称作DOM树；这个树上所有的东西都叫节点，节点有很多类（节点共12类）

  - 元素节点       标签

  - 属性节点       属性

  - 文本节点       内容

  - 注释节点       注释  

    这些节点如果我们通过DOM方法去获取或者其它的操作去使用的话，就叫DOM对象

## 二、Dom的基本使用

### 1. window.onload

#### 1.1 使用场景

​	我们都知道页面的代码顺序是从上往下进行加载，很多时候我们要对页面中的某一个模块进行操作，这时候我们常常使用javascript代码来进行操作。为了能够保证操作的模块或对象在js代码之前就加载了，我们不得不把js代码放在页面的底端。但是我们在设计页面的时候，为了把js代码放在一起，或者一个让页面更加简洁的位置，那就有可能将js写在body之前，会出现代码中操作的对象未被加载的情况，那么我们该如何去解决呢？这时候window.onload就被有了存在的意义了。

#### 1.2 是什么？

​	window.onload是一个事件，在文档加载完成后能立即触发，并且能够为该事件注册事件处理函数。将要对对象或者模块进行操作的代码存放在处理函数中。即：window.onload =function (){这里写操作的代码};

#### 1.3 案例

+ 在js代码执行的时候，而对象还未被加载，导致相当于无操作的实例：

```html
<!DOCTYPE html>
<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
		<title>使用window.onload()，操作对象 未被加载</title>
		<script type="text/javascript">
				document.getElementById("s").style.color = "green";
		</script>
	</head>
	<body>
		<span id="s">兄弟，你要坚强，当然是选择原谅他啊！！！</span>
	</body>
</html>

```

+ 使用window.onload()方法处理的情况的实例：

```html
<!DOCTYPE html>
<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
		<title>使用window.onload()，操作对象 已被加载</title>
		<script type="text/javascript">
			window.onload = function() {
				document.getElementById("s").style.color = "green";
			};
		</script>
	</head>
	<body>
		<span id="s">大哥，你要坚强，当然是选择原谅他啊！！！</span>
	</body>
</html>

```

### 2. 获取Dom对象，操作元素属性

#### 2.1 document.getElementById

​	这个是document下的一个方法，通过id获取到相关元素  封装为dom对象返回，如果没有id则没办法获取，这个方法只能获取一个dom元素对象。

#### 2.2 点击事件onclick

**事件三要素**     

​	事件源 （承受事件的对象）          

​	事件类型onclick           

​	事件处理回调函数    回调函数就是不需要调用就自己执行的函数

**事件处理三大步**      

​	获取事件源DOM对象   

​	添加对应事件监听（onclick）   

​	书写处理回调

**事件写好之后可以重复触发执行；**

​         案例练习1：  点击按钮实现一个数字自增

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<button id="btn">按钮</button>

		<script type="text/javascript">
			window.onload = function() {
				var btn = document.getElementById('btn');
				var n = 0;
				btn.onclick = function() {
					n++;
					console.log(n);
				}
			}
		</script>
	</body>
</html>

```

​	案例练习2：点击加号按钮和减号按钮

#### 2.3 案例

+ 修改dom对象的原生属性---普通属性

  **点击按钮修改图片的路径**

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>

		<img src="img/01.jpg" id="imgSrc" />

		<a href="https://www.baidu.com" id="aa">点我</a>

		<button id="btn">按钮</button>

		<script type="text/javascript">
			//点击按钮修改图片的路径 a标签的href 及 id   
			//没有特殊说明都可以这样操作
			window.onload = function() {
				var btn = document.getElementById('btn');
				var imgNode = document.getElementById('imgSrc');
				var aNode = document.getElementById('aa');

				btn.onclick = function() {
					imgNode.src = 'img/02.jpg';
					//imgNode['src'] = 'img/02.jpg';
					aNode.href = 'http://www.atguigu.com/';
				}
			}
		</script>
	</body>
</html>
```

+ 修改dom对象的原生属性---特殊属性1

  注意观察页面标签属性是否添加。 

  **点击按钮修改多选框选中**

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		
		<input type="checkbox" id="check"/> <br />
		<button id="btn">按钮</button>
		
		<script type="text/javascript">
		//点击按钮修改多选框选中
			window.onload = function(){
				var btn = document.getElementById('btn');
				var inputNode = document.getElementById('check');
				
				btn.onclick = function(){
					//元素当中的属性和属性值相同的这种属性，js操作的时候值使用true和false
                    // 注意使用checked也是可以的  但是后期会有问题！！！
 					inputNode.checked = true;
				}
			}
		
		</script>
	</body>
</html>

```

+ 修改dom对象的原生属性---特殊属性2

  **点击修改p标签的背景颜色（通过改变类名实现）**

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			.p1{
				background-color: red;
			}
			.p2{
				background-color: green;
			}
			.p3{
				background-color: blue;
			}
		</style>
	</head>
	<body>
		<p class="p1" id="pp">欢迎来到红浪漫</p>
		
		<script type="text/javascript">
		//点击p修改p的背景色，通过类名实现
			window.onload = function(){
				var pNode = document.getElementById('pp');
				pNode.onclick = function(){
					//天生属性之特殊属性 class类属性，
					// pNode.class = 'p2';
					// pNode['class'] = 'p2';
					//在js当中不叫class 叫className
					// pNode.className = 'p2';
					pNode['className'] = 'p3';
				}
			}	
		</script>
	</body>
</html>
```

+ 修改dom对象的自定义属性

  setAttribute和getAttribute的用法

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			.p1{
				background-color: red;
			}
			.p2{
				background-color: green;
			}
		</style>
	</head>
	<body>
		<p class="p1" id="pp" aa="bb">我是一个段落</p>
		<script type="text/javascript">
			window.onload = function() {
				var pNode = document.getElementById('pp');
				pNode.onclick = function() {
					//对于天生的属性无论是一般属性还是特殊属性 都可以使用点语法和[]去操作
					//					this.id = 'ppp';
					//					pNode.className = 'p2';

					//自定义属性，没办法是用点语法和[]语法
					//					this.aa = 'cc';
					//					this['aa'] = 'cc';

					//对于自定义的属性，只能用下面两个方法去读写
					//					console.log(this.getAttribute('aa'));//读取属性的属性值
					//					this.setAttribute('aa','cc')//设置属性的属性值

					//这两个方法是通用的，天生的属性也可以使用,并且类名直接使用class不用改为className
					this.setAttribute('id', 'ppp');
					this.setAttribute('class', 'p2');
				}
			}
		</script>
	</body>
</html>
```

### 3. 获取Dom对象的6种方法

+ document.getElementById                         <!--通过id属性获取dom对象-->             
+ document.getElementsByTagName          <!--通过标签名字获取dom对象-->  
+ document.getElementsByClassName       <!--通过class属性获取dom对象-->  
+ document.getElementsByName                <!--通过name属性获取dom对象-->  
+ document.querySelector                             <!--通过选择器获取dom对象-->  
+ document.querySelectorAll                         <!--通过选择器获取dom对象-->  

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<ul>
			<li class="sing">我是列表项1</li>
			<li class="sing">我是列表项2</li>
			<li class="sing" id="single">我是列表项3</li>
			<li class="sing" name="singName">我是列表项4</li>
			<li name="singName">我是列表项5</li>
		</ul>
		
		<script type="text/javascript">
			window.onload = function(){
				//通过id获取一个dom对象
				// var liNode = document.getElementById('single');
				// console.log(liNode);
				
				//通过标签名获取多个dom对象组成的一个伪数组
				// var liNodes = document.getElementsByTagName('li');
				// console.log(liNodes);
				// console.log(liNodes[2]);
				
				//通过类名去获取，获取的也是多个dom对象组成的伪数组
				// var liNodes = document.getElementsByClassName('sing');
				// console.log(liNodes);
				// console.log(liNodes[2]);
				
				// 通过name属性来获取对象
				// var liNodes = document.getElementsByName('singName');
				// console.log(liNodes);
				// console.log(liNodes[1]);
				
				//通过css选择器去获取元素形成dom对象，只要选择器能选中，就获取；
				
				//document.querySelector只能拿到一个dom对象，如果选择器选中多个，只拿第一个；
				// var liNode = document.querySelector('#single');
				// var liNode = document.querySelector('li:nth-child(3)');
				// console.log(liNode);

				//document.querySelectorAll获取多个使用，返回的是一个伪数组，即使只有一个返回的也是伪数组
				// var liNodes = document.querySelectorAll('.sing');
				// console.log(liNodes);
			}
		</script>
	</body>
</html>

```

### 4. 操作元素内容

#### 4.1 操作单个元素的内容

innerText和innerHTML的基本使用

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<p>
			我是尚硅谷
			<span>
				前端讲师
			</span>
		</p>
		<script type="text/javascript">
			window.onload = function() {
				var pNode = document.querySelector('p');

				pNode.onclick = function() {
					//读：
					//如果获取的元素当中没有其它的元素
					//那么这两个都是直接获取文本（innerHTML获取的东西带空白和换行，innerText不带）
					//console.log(this.innerText);//如果内部有其他标签，只是获取标签内部的所有文本，标签不会获取
					//console.log(this.innerHTML);//如果内部有其他标签，文本和标签都会获取


					//写：
					//如果设置的内容当中没有标签内容
					//那么这两个都是直接把p当中所有的东西替换成文本内容
					//this.innerText = '红浪漫晶哥';
					//this.innerHTML = '红浪漫晶哥';
					//this.innerText = '<h1>红浪漫晶哥</h1>';//如果设置的内容当中有其他标签内容，那么标签是原样字符串显式在页面上；
					this.innerHTML = '<h1>红浪漫晶哥</h1>'; //如果设置的内容当中有其他标签内容，那么标签是在页面上渲染生效的；
				}
			}
		</script>
	</body>
</html>

```

#### 4.2 操作多个元素的内容

+ 点击第一个p标签，然后将所有的p标签的内容修改为哈哈

  ```html
  <!DOCTYPE html>
  <html>
  	<head>
  		<meta charset="UTF-8">
  		<title></title>
  	</head>
  	<body>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<script type="text/javascript">
  			//点击第一个p,所有的p内容全部改为哈哈
  			window.onload = function() {
  				//第一步，拿到所有的p
  				var pNodes = document.querySelectorAll('p');
  				//第二步，对第一个p标签添加点击事件监听
  				pNodes[0].onclick = function() {
  					for (var j = 0; j < pNodes.length; j++) {
  						pNodes[j].innerHTML = '哈哈';
  					}
  				}
  			}
  		</script>
  	</body>
  </html>

  ```

+ 点击任意一个p标签，然后将所有的p标签的内容修改为哈哈

  ```html
  <!DOCTYPE html>
  <html>
  	<head>
  		<meta charset="UTF-8">
  		<title></title>
  	</head>
  	<body>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<script type="text/javascript">
  			//点击任意的p,所有的p内容全部改为哈哈
  			window.onload = function() {
  				//第一步，拿到所有的p
  				var pNodes = document.querySelectorAll('p');
  				for (var i = 0; i < pNodes.length; i++) {
  					//外层for循环执行的时候，内部的函数是不执行的
  					pNodes[i].onclick = function() {
  						//函数内部执行是点击p之后才会执行
  						//点击任何的p，都是让所有的p内容变为哈哈
  						for (var j = 0; j < pNodes.length; j++) {
  							pNodes[j].innerHTML = '哈哈';
  						}
  					}
  				}
  			}
  		</script>
  	</body>
  </html>
  ```


#### 4.3 排他思想操作多个元素

+ 方案1

  ```html
  <!DOCTYPE html>
  <html>
  	<head>
  		<meta charset="UTF-8">
  		<title></title>
  	</head>
  	<body>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<script type="text/javascript">
  			//点击任意的p,点击的这一个p变成哈哈，其余的p变成呵呵
  			//排它思想
  			//1、先让所有的元素处于同样的状态
  			//2、再让那个特殊的自己改变

  			window.onload = function() {
  				//第一步，拿到所有的p
  				var pNodes = document.querySelectorAll('p');
  				//第一种采用this
  				for (var i = 0; i < pNodes.length; i++) {
  					pNodes[i].onclick = function() {
  						//排它 先让所有的变成哈哈
  						for (var j = 0; j < pNodes.length; j++) {
  							pNodes[j].innerText = '呵呵';
  						}

  						//接着再让点击的那一个变成哈哈
  						//不能使用pNodes[i]，函数内部是点击的时候执行的，而点击的时候外部循环早都执行完了
  						//外部循环变量i都已经不是你想的那个了
  						//						console.log(i);
  						//						pNodes[i].innerHTML = '哈哈';

  						this.innerHTML = '哈哈';
  					}
  				}
  			}
  		</script>
  	</body>
  </html>

  ```

+ 方案2

  ```html
  <!DOCTYPE html>
  <html>
  	<head>
  		<meta charset="UTF-8">
  		<title></title>
  	</head>
  	<body>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<p>嘿嘿</p>
  		<script type="text/javascript">
  			//点击任意的p,点击的这一个p变成哈哈，其余的p变成呵呵
  			//排它思想
  			//1、先让所有的元素处于同样的状态
  			//2、再让那个特殊的自己改变

  			window.onload = function() {
  				//第一步，拿到所有的p
  				var pNodes = document.querySelectorAll('p');
  				for (var i = 0; i < pNodes.length; i++) {
  					pNodes[i].index = i; //循环的时候，把每个dom对象的下标，存储在这个对象身上的一个属性当中
  					pNodes[i].onclick = function() {
  						//排它 先让所有的变成哈哈
  						for (var j = 0; j < pNodes.length; j++) {
  							pNodes[j].innerText = '呵呵';
  						}
  						pNodes[this.index].innerHTML = '哈哈';
  					}
  				}

  			}
  		</script>
  	</body>
  </html>

  ```

+ 排他思想实现轮播小圆点切换

  ```html
  <!DOCTYPE html>
  <html>
  	<head>
  		<meta charset="UTF-8">
  		<title></title>
  		<style>
  			/*css初始化*/
            
              /*清除默认边距*/
  			*{
  				margin: 0;
  				padding: 0;
  			}
            	
              /*列表样式：无*/
  			ul,li{
  				list-style: none;
  			}
            	/*将元素显示为块级元素*/
  			img{
  				display: block;
  			}
            	/*删除下划线*/
  			a{
  				text-decoration: none;
  			}
              /*定义无轮廓*/
  			input{
  				outline: none;
  			}
  			.clearFix:after{
  				content: '';
  				display: block;
  				clear: both;
  			}
  			
  			.list{
  				/*所有的样式都先考虑宽和高*/
  				overflow: hidden;
  			}
  			
  			.list li{
  				float: left;
  				width: 40px;
  				height: 40px;
  				border-radius: 50%;
  				margin-right: 10px;
  				background-color: gray;
  			}
  			.list li.current{
  				background-color: red;
  			}
  			
  			
  		</style>
  	</head>
  	<body>
  		<ul class="list">
  			<li class="current"></li>
  			<li></li>
  			<li></li>
  			<li></li>
  			<li></li>
  		</ul>
  
  		<script type="text/javascript">
  			
  		</script>
  	</body>
  </html>
  ```


  js实现：

  ```js
  window.onload = function() {
  				var liNodes = document.querySelectorAll('.list li');

  				for (var i = 0; i < liNodes.length; i++) {
  					liNodes[i].onclick = function() {
  						//先让所有的变灰
  						for (var j = 0; j < liNodes.length; j++) {
  							liNodes[j].className = '';
  						}
  						//再让点击的那一个变红
  						this.className = 'current';
  					}
  				}
  			}
  ```

#### 4.4 鼠标事件

+ onclick                                                 <!--点击-->
+ ondblclick                                            <!--双击-->
+ oncontextmenu                                 <!--右击-->
+ onmousemove                                  <!--鼠标移动-->
+ onmouseover/onmouseout            <!--鼠标移入移出-->
+ onmouseenter/onmouseleave       <!--鼠标移入移出-->
+ onmousedown/onmouseup            <!--鼠标点击和抬起-->

案例1：点击按钮修改div元素的宽高以及背景色

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			div{
				width: 300px;
				height: 300px;
				background-color: green;
			}
		</style>
	</head>
	<body>
		<div></div>
		<button>按钮</button>

		<script type="text/javascript">
			
		</script>
	</body>
</html>

```

js实现：

```js
window.onload = function() {
				var btn = document.querySelector('button');
				var box = document.querySelector('div');

				btn.onclick = function() {
					//js操作的样式都是行内样式
					//一般我们去修改样式用的就是下面这样的写法
					box.style.width = '500px';
					box.style.height = '500px';
					box.style.backgroundColor = 'red';
				}
			}
```

案例2：鼠标移入高亮显示

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			ul,li{
				list-style: none;
			}
			
			a{
				text-decoration: none;
			}
			
			.list{
				width: 200px;
				height: 150px;
				border: 1px solid black;
			}
			.list li{
				width: 200px;
				height: 50px;
				background-color: hotpink;
				text-align: center;
				line-height: 50px;
			}
			
			.list li:nth-child(2){
				border-top: 1px solid black;
				border-bottom: 1px solid black;
				box-sizing: border-box;
			}
			
			.list li a{
				font-size: 20px;
				color: white;
			}
			
		</style>
	</head>
	<body>
		<ul class="list">
			<li><a href="javascript:;">大哥的桂芬</a></li>
			<li><a href="javascript:;">大哥的秀琴</a></li>
			<li><a href="javascript:;">大哥的诸葛钢铁</a></li>
		</ul>

		<script type="text/javascript">
			
		</script>

	</body>
</html>

```

js实现：

```js
window.onload = function() {
				var liNodes = document.querySelectorAll('.list li');
				for (var i = 0; i < liNodes.length; i++) {
					liNodes[i].onmouseover = function() {
						this.style.backgroundColor = 'red';
					};
					liNodes[i].onmouseout = function() {
						this.style.backgroundColor = 'green';
					}
				}
			}
```

案例3：隔行变色

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<table>
			<tr>
				<th>班级</th>
				<th>姓名</th>
				<th>年龄</th>
			</tr>
			
          	<tr>
				<td>一班</td>
				<td>迷你马</td>
				<td>20</td>
			</tr>
          
			<tr>
				<td>一班</td>
				<td>小马</td>
				<td>20</td>
			</tr>
			<tr>
				<td>一班</td>
				<td>中马</td>
				<td>21</td>
			</tr>
			<tr>
				<td>一班</td>
				<td>老马</td>
				<td>22</td>
			</tr>
		</table>
		
		<script type="text/javascript">
			
		</script>
	</body>
</html>
```

js实现：

```js
window.onload = function(){
				//拿到所有的tr
				var trNodes = document.querySelectorAll('tr');
				for(var i = 0; i < trNodes.length; i++){
					if(i % 2 == 0){
						trNodes[i].style.backgroundColor = 'red';
					}else{
						trNodes[i].style.backgroundColor = 'green';
					}
				}
			}
```

案例4：开关状态改变div背景色

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			#box{
				width: 300px;
				height: 300px;
				background-color: red;
			}
		</style>
	</head>
	<body>
		<div id="box">

		</div>
		<script type="text/javascript">
			
		</script>
	</body>
</html>

```

js实现：

```js
window.onload = function() {
				var box = document.getElementById('box');
				//true就代表盒子目前是红色的，false就代表盒子目前是绿色的
				var flag = true;

				box.onclick = function() {
					if (flag) {
						//代表目前是红色的，需要改成绿色的
						box.style.backgroundColor = 'green';
						flag = false;
					} else {
						//代表目前是绿色的，需要改成红色的
						box.style.backgroundColor = 'red';
						flag = true;
					}
					// flag = !flag;
				}
			}
```

案例5：开关实现风车的转动和停止（启动和停止c3动画）

![image-20241202151204332](./assets/image-20241202151204332.png)

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			ul,li{
				list-style: none;
			}
			
			#box{
				position: relative;
				width: 300px;
				height: 300px;
				background-color: red;
				margin: 50px auto;
			}
			
			#box .list{
				width: 300px;
				height: 100%;
				animation: move 2s linear infinite;
			}
			
			@keyframes move{
				from{transform: rotate(0)}
				to{transform: rotate(360deg)}
			}
			
			#box .list li{
				float: left;
				width: 150px;
				height: 150px;
				background-color: greenyellow;
			}
			
			#box .list li:first-child,#box .list li:last-child{
				border-radius: 0 80% 0 80%;
			}
			#box .list li:nth-child(2),#box .list li:nth-child(3){
				border-radius: 80% 0 80% 0;
			}
			
			#box button{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				bottom: -100px;
			}
		</style>
	</head>
	<body>
		<div id="box">
			<ul class="list">
				<li></li>
				<li></li>
				<li></li>
				<li></li>
			</ul>

			<button>转/停</button>
		</div>

		<script type="text/javascript">
			
		</script>
	</body>
</html>
```

js实现：

```js
window.onload = function() {
				var btn = document.querySelector('#box button');
				var ulNode = document.querySelector('#box .list');

				var flag = true; //true就代表当前风车在转，false就代表风车暂停着
				btn.onclick = function() {
					if (flag) {
						ulNode.style.animationPlayState = 'paused';
					} else {
						ulNode.style.animationPlayState = 'running';
					}
					flag = !flag;
				}
			}
```

案例6：开关实现显示和隐藏div 

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			#box{
				width: 300px;
				height: 200px;
				background-color: hotpink;
				transform: skew(0deg);
				/*
				 * 隐藏元素的方式
				display: none;   不占位
				visibility: hidden;  占位
				opacity: 0;  透明度位0
				transform: translateX(-10000px);
				transform: scale(0);
				transform: rotateY(90deg);
				transform: skew(90deg);
				width: 0;
				height: 0;*/
			}
		</style>
	</head>
	<body>
		<div id="box"></div>
		<button id="btn">显示/隐藏</button>
		<script type="text/javascript">
			
		</script>

	</body>
</html>
```

js实现：

```js
window.onload = function() {
				var btn = document.querySelector('#btn');
				var box = document.getElementById('box');

				var flag = true; //代表盒子目前显示
				btn.onclick = function() {
					if (flag) {
						box.style.visibility = 'hidden';
					} else {
						box.style.visibility = 'visible';
					}
					flag = !flag;
				}
			}
```

#### 4.5 兼容性封装读写内容

**浏览器的兼容性：**

+  Chrome  fireFox  IE   safari  opera

**浏览器分为高级浏览器和低级浏览器：**

+ 以IE8为分水岭，包含IE8在内以下的就是低级浏览器
+ IE8以上和其它的都是高级浏览器

**innerText和textContent区别？**

+ innerText和textContent都是用来操作元素的文本（不会包含标签）
+ textContent可以获取到隐藏的元素的内容
+ innnerText获取不到
+ textContent只有高级浏览器才能用
+ innnerText所有浏览器都能用

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<p id="p1">小马</p>
		<p style="visibility: hidden;" id="p2">老马</p>
		<script type="text/javascript">
			window.onload = function() {
				//var pNodes = document.querySelectorAll('p');
				var p1 = document.getElementById('p1');
				var p2 = document.getElementById('p2'); //通过id获取元素的方法，高低都支持
				console.log(p1.innerText);
				console.log(p2.innerText); //拿不到隐藏的元素内容

				//console.log(p1.textContent);
				//console.log(p2.textContent);//可以拿到隐藏的元素内容，但是只有高级浏览器认识
			}
		</script>
	</body>
</html>

```

案例1：兼容性封装读写内容

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<p id="pp">老马</p>

		<script type="text/javascript">
			//如果用户使用的是高级浏览器就自动的通过textContent去操作内容
			//如果用户使用的是低级浏览器就自动的通过innerText去操作内容
			var pNode = document.getElementById('pp');
			//			console.log(pNode.textContent);不能直接写，因为这样只能满足高级浏览器的用户操作内容，低级浏览器不能
			//			console.log(getOrSetContent(pNode));//兼容性获取P内部的内容
			getOrSetContent(pNode, '老马过河'); //兼容性设置p内部的内容

			function getOrSetContent(node, content) {
				if (arguments.length === 1) {
					//在获取内容
					if (node.textContent) {
						//证明是高级
						return node.textContent;
					} else {
						//低级浏览器
						return node.innerText;
					}
				} else if (arguments.length === 2) {
						//在设置内容
					if (node.textContent) {
						//证明是高级
						node.textContent = content;
					} else {
						//低级浏览器
						node.innerText = content;
					}
				}
			}
		</script>
	</body>
</html>

```

案例2：兼容性封装读写内容2

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<p id="pp">老马</p>


		<script type="text/javascript">
			//如果用户使用的是高级浏览器就自动的通过textContent去操作内容
			//如果用户使用的是低级浏览器就自动的通过innerText去操作内容
			var pNode = document.getElementById('pp');
			//			console.log(pNode.textContent);不能直接写，因为这样只能满足高级浏览器的用户操作内容，低级浏览器不能
			//			console.log(getOrSetContent(pNode));//兼容性获取P内部的内容
			getOrSetContent(pNode, '老马过河'); //兼容性设置p内部的内容

			//函数优化
			function getOrSetContent(node, content) {
				if (arguments.length === 1) {
					//在获取内容
					//					return node.textContent?node.textContent:node.innerText
					return node.textContent || node.innerText;
				} else if (arguments.length === 2) {
					//在设置内容
					node.textContent ? node.textContent = content : node.innerText = content;
				}
			}
		</script>
	</body>
</html>
```

### 5. 键盘事件

+ onkeyup          <!--按键抬起-->
+ onkeydown     <!--按键落下-->
+ onfocus           <!--获取焦点-->
+ onblur             <!--失去焦点-->

#### 5.1 onkeyup和onkeydown使用

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<input type="text" />
		<!--键盘事件除了给表单类元素添加以外还能给document-->
		
		<script type="text/javascript">
			window.onload = function(){
				var inputNode = document.querySelector('input');
				
//				inputNode.onkeydown = function(){
//					console.log('按下');//如果按下不放，那么这个按下事件是重复触发
//				}
				
				inputNode.onkeyup = function(){
					console.log('抬起');//只会触发一次，用的比较多，可以保证事件函数只执行一次
				}
			}
		</script>
	</body>
</html>
```

#### 5.2 keycode键码 

​	存在于事件对象当中，也就是我们回调函数的第一个形参；这个对象不是我们创建，当事件发生的时候，系统会创建好这个事件对象，并且传参（实参）调用；事件对象当中包含了和事件相关的一切，说的通俗一些就是根据键码判断当前的按键是什么。

**案例:** 如果输入的是回车则打印回车，如果输入的是shift那么就打印shift

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<input type="text" />

		<script type="text/javascript">
			window.onload = function() {
				var inputNode = document.querySelector('input');

				inputNode.onkeyup = function(e) {
					//与其说我们在讲键盘事件，不如说我们在讲怎么区分哪个键的事件
					//区分哪个键，我们需要通过键码去区分
					//键码在事件对象当中：每一个事件触发的时候都会有独立事件对象
					//  事件对象就是回调函数的第一个参数，所有的事件触发的时候都会有这个对象
					//  事件对象是一个对象，不是我们自己封装的对象，而是当触发事件的时候，系统会
					//  自动的帮我们把和这一次触发事件相关的信息封装为 一个对象
					//  系统会调用我们的回调函数，会把这个事件对象传给回调函数的第一个形参
					//	console.log(e);
					//如果是回车，那么就打印回车
					if (e.keyCode === 13) {
						console.log('回车')
					} else if (e.keyCode === 16) {
						console.log('shift')
					}
				}
			}
		</script>
	</body>
</html>
```

#### 5.3 onfocus和onblur

+ onfocus获取焦点
+ onblur  失去焦点

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			input{
				outline: none;
			}	
		</style>
	</head>
	<body>
		<input type="text" value="老马大哥" />
		<script type="text/javascript">
			//获取焦点的时候，input当中的值字体颜色为green  背景色为red  
			//失去焦点的时候，input当中的值字体颜色和背景色都随机变色（变色龙）
			window.onload = function() {
				var inputNode = document.querySelector('input');
				//获取焦点事件
				inputNode.onfocus = function() {
					this.style.color = 'green';
					this.style.backgroundColor = 'red';
				};
				//失去焦点事件.
				inputNode.onblur = function() {
					//给字体颜色求的随机颜色
					var red1 = Math.floor(Math.random() * 256);
					var green1 = Math.floor(Math.random() * 256);
					var blue1 = Math.floor(Math.random() * 256);
					//给背景颜色求的随机颜色
					var red2 = Math.floor(Math.random() * 256);
					var green2 = Math.floor(Math.random() * 256);
					var blue2 = Math.floor(Math.random() * 256);
					//设置随机颜色
					this.style.color = 'rgb(' + red1 + ',' + green1 + ',' + blue1 + ')';
					this.style.backgroundColor = 'rgb(' + red2 + ',' + green2 + ',' + blue2 + ')';
				};
			}
		</script>
	</body>
</html>
```

### 6. 案例练习

+ 全选，全不选，反选

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<input type="checkbox" id="c1"/>
		<label for="c1">抽烟</label>
		
		<label>
			<input type="checkbox" />喝酒
		</label>
		
		<label>
			<input type="checkbox" />烫头
		</label>
		
		<label>
			<input type="checkbox" />打豆豆
		</label>
		
		<br />		
		<button>全选</button>
		<button>全不选</button>
		<button>反选</button>
		
		<script type="text/javascript">
		
		</script>
	</body>
</html>
```

js实现：

```js
	window.onload = function(){
				var btns = document.querySelectorAll('button');
				var inputNodes = document.querySelectorAll('input');
				//全选
				btns[0].onclick = function(){
					for(var i = 0; i < inputNodes.length; i++){
						inputNodes[i].checked = true;
					}
				}
				//全不选
				btns[1].onclick = function(){
					for(var i = 0; i < inputNodes.length; i++){
						inputNodes[i].checked = false;
					}
				}
				
				//反选
				btns[2].onclick = function(){
					for(var i = 0; i < inputNodes.length; i++){
						inputNodes[i].checked = !inputNodes[i].checked;
					}
				}
			}
```

+ 轮播的渐变

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			ul,li{
				list-style: none;
			}
			
			img{
				display: block;
				/*vertical-align: middle;*/
			}
			
			a{
				text-decoration: none;
			}
			
			input{
				outline: none;
			}
			
			.clearFix:after{
				content: '';
				display: table;
				clear: both;
			}
			
			#box{
				position: relative;
				width: 600px;
				height: 300px;
				margin: 50px auto;
				overflow: hidden;
			}
			
			#box .list{
				width: 3000px;
				height: 300px;
			}
			
			#box .list li{
				float: left;
				width: 600px;
				height: 300px;
			}
			
			#box .list li img{
				width: 600px;
				height: 300px;
			}
			
			
			#box span{
				position: absolute;
				top: 50%;
				transform: translateY(-50%);
				width: 50px;
				height: 100px;
				background-color: rgba(200,200,200,.7);
				font-size: 50px;
				text-align: center;
				line-height: 100px;
				color: white;
				opacity: 0;
				transition: opacity 10s;
			}
			#box .left{
				left: 0;
			}
			#box .right{
				right: 0;
			}
			
			#box .iconList{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				bottom: 10px;
				overflow: hidden;
			}
			
			#box .iconList li{
				float: left;
				width: 40px;
				height: 40px;
				margin-right: 10px;
				border-radius: 50%;
				background-color: gray;
			}
			
			#box .iconList li.current{
				background-color: red;
			}
			
			
		</style>
	</head>
	<body>
		<div id="box">
			<ul class="list">
				<li><img src="img/1.jpg"/></li>
				<li><img src="img/2.jpg"/></li>
				<li><img src="img/3.jpg"/></li>
				<li><img src="img/4.jpg"/></li>
				<li><img src="img/5.jpg"/></li>
			</ul>
			
			<span class="left">  <  </span>
			<span class="right">  >  </span>
			
			
			<ul class="iconList">
				<li class="current"></li>
				<li></li>
				<li></li>
				<li></li>
				<li></li>
			</ul>
		</div>
		
		<script type="text/javascript">
			
		</script>
	</body>
</html>
```

js实现：

```js
window.onload = function(){
				var box = document.getElementById('box');
				var spanNodes = document.querySelectorAll('#box span');
				//移入
				box.onmouseenter= function(){
					spanNodes[0].style.opacity = 1;
					spanNodes[1].style.opacity = 1;
				};
				//移出
				box.onmouseleave = function(){
					spanNodes[0].style.opacity = 0;
					spanNodes[1].style.opacity = 0;
				};
			}
```

+ 二级菜单鼠标移入一级显示对应的二级菜单

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			ul,li{
				list-style: none;
			}
			a{
				text-decoration: none;
				color: white;
			}
			
			.list{
				position: relative;
				width: 200px;
				height: 150px;
				border: 1px solid black;
			}
			
			.list>li{
				width: 200px;
				height: 50px;
				background-color: hotpink;
				text-align: center;
				line-height: 50px;
			}
			
			
			.list>li:nth-child(2){
				border-top: 1px solid black;
				border-bottom: 1px solid black;
				box-sizing: border-box;
			}
			
			.list>li .listIn{
				position: absolute;
				left: 200px;
				top: -1px;
				width: 200px;
				height: 150px;
				border: 1px solid purple;
				display: none;
			}
			
			.list li .listIn li{
				width: 200px;
				height: 50px;
				background-color: skyblue;
			}
			.list li .listIn li:nth-child(2){
				border-top: 1px solid purple;
				border-bottom: 1px solid purple;
				box-sizing: border-box;
			}
			
			
		</style>
	</head>
	<body>
		<ul class="list">
			<li>
				<a href="javascript:;">家电</a>	
				<ul class="listIn">
					<li><a href="javascript:;">电视</a></li>
					<li><a href="javascript:;">冰箱</a></li>
					<li><a href="javascript:;">洗衣机</a></li>
				</ul>
			</li>
			
			<li>
				<a href="javascript:;">衣服</a>	
				<ul class="listIn">
					<li><a href="javascript:;">男装</a></li>
					<li><a href="javascript:;">女装</a></li>
					<li><a href="javascript:;">童装</a></li>
				</ul>
			</li>
			
			<li>
				<a href="javascript:;">数码</a>	
				<ul class="listIn">
					<li><a href="javascript:;">照相机</a></li>
					<li><a href="javascript:;">笔记本</a></li>
					<li><a href="javascript:;">手机</a></li>
				</ul>
			</li>
		</ul>
		
		
		<script type="text/javascript">
			
		</script>
	</body>
</html>
```

js实现：

```js
//移入哪一个一级的li，让对应的这个li下的二级ul显示
			//移出再消失
			
			window.onload = function(){
				var liNodes = document.querySelectorAll('.list>li');
				var ulNodes = document.querySelectorAll('.list>li .listIn');
				
				for(var i = 0; i < liNodes.length; i++){
					liNodes[i].index = i;
					liNodes[i].onmouseover = function(){
						//让移入的这个li对应的二级菜单显示出来
						//移入的这个li的下标刚好和要显示的二级ul下标一样
						ulNodes[this.index].style.display = 'block'; 
					};
					
					liNodes[i].onmouseout = function(){
						ulNodes[this.index].style.display = 'none'; 
					}
				}
				
			}
```

+ 幽灵按钮

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			#box{
				position: relative;
				width: 250px;
				height: 150px;
				background-color: red;
				margin: 50px auto;
				text-align: center;
				line-height: 150px;
				color: purple;
				font-size: 30px;
				font-weight: bold;
				transition: 2s;
			}
			
			#box div{
				position: absolute;
				width: 0;
				height: 30px;
				background-color: green;
				transition: 2s;
			}
			
			#box .topBox{
				left: 0;
				top: 0;
			}
			
			#box .bottomBox{
				right: 0;
				bottom: 0;
			}
			
		</style>
	</head>
	<body>
		<div id="box">
			懒人马大哥
			<div class="topBox"></div>
			<div class="bottomBox"></div>
		</div>
		
		<script type="text/javascript">
			
		</script>
	</body>
</html>
```

js实现：

```js
window.onload = function(){
				var box = document.getElementById('box');
				var topBox  = document.querySelector('#box .topBox');
				var bottomBox  = document.querySelector('#box .bottomBox');
				
				box.onmouseover = function(){
					topBox.style.width = 250 + 'px';
					bottomBox.style.width = 250 + 'px';
					topBox.style.backgroundColor = 'hotpink';
					bottomBox.style.backgroundColor = 'hotpink';
					this.style.color = 'greenyellow';
					this.style.backgroundColor = 'skyblue';
				};
				
				box.onmouseout = function(){
					topBox.style.width = 0;
					bottomBox.style.width = 0;
					topBox.style.backgroundColor = 'green';
					bottomBox.style.backgroundColor = 'green';
					this.style.color = 'purple';
					this.style.backgroundColor = 'red';
				};
				
			}
```

## 三、Dom-节点操作

### 1. 节点的概念

+ 什么是节点   

  文档树所有包含的东西都可以称作节点；最关注的节点是元素节点（就是我们平时所说的标签）

+ 常用的节点分类 

  + 元素节点--标签        
  + 文本节点--标签的内容
  + 属性节点--标签的属性
  + 注释节点--注释        

+ 查找节点是相对的操作

  如果你拿html的子节点,就是html当中所有的节点但是不包含后代节点，只是子节点

​        后代和子代要分清

​        祖先和父要分清

+ 要求了解：节点的分类   各个节点的含义

### 2. 子节点和子元素节点（父节点和父元素）

#### 2.1 子节点和子元素节点

+ childNodes    拿到的是某个元素的**子节点**：包括子元素节点和文本子节点，如果有注释还有注释节点； 
+ children    拿到的是某个元素的**子元素节点**
+ 子节点:childNodes (儿子节点):
  + 高级浏览器: 元素,文本(文本,空格,换行),注释


+ 子元素节点： children(儿子元素):
  + 高级浏览器:元素
  + 低版本浏览器：元素，注释

案例1：childNodes查询所有子节点

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		
		<div id="box">
			<p>老马大哥</p>
			<span>哈哈</span>
			<!--我是注释-->
		</div>
		
		<script type="text/javascript">
			window.onload = function(){
				//要拿到一个元素的子节点，首先得获取到这个元素
				var box = document.getElementById('box');//拿到的都是指定的元素节点，封装成DOM对象
				console.log(box.childNodes);
				//拿的是div元素节点内部的所有子节点，放在伪数组当中
				//包含元素节点、文本节点、注释节点
				//以后我们最后关心的就是元素节点，元素节点拿到了就可以肆意妄为
			}
		</script>
	</body>
</html>
```

案例2：节点类型

```
							nodeType   nodeName   nodeValue
	文本节点                    3         #text       文本内容
	元素节点                    1         元素名大写   null
	注释节点                    8         #comment    注释内容
```

案例3：找出box内部所有的子元素节点，放在一个真数组当中

```js
var arr= [];
for(var i = 0; i < box.childNodes.length; i++){
	if(box.childNodes[i].nodeType === 1){
		arr.push(box.childNodes[i]);
	}
}
console.log(arr);
```

案例4：children

```js
console.log(box.children);
//拿到div元素节点内部的所有子元素节点
//但是它有一个问题，高级浏览器是可以的，低级浏览器除了子元素节点还会拿到注释节点
//找出box内部所有的子元素节点，放在一个真数组当中，因为children有可能低级浏览器拿到注释
var arr= [];
for(var i = 0; i < box.children.length; i++){
		if(box.children[i].nodeType === 1){
				arr.push(box.children[i]);
		}
}
console.log(arr);
```

2.2 父节点和父元素节点

```js
//父节点和父元素节点
//也是两个属性，这两个属性拿到的都是父元素节点
console.log(box.parentNode);//拿到div元素节点的父节点
console.log(box.parentElement);//拿到div元素节点的父元素节点
```

### 3. 获取节点的其他方式

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<ul>
			<li>我是列表项1</li>
			<li>我是列表项2</li>
			<li>我是列表项3</li>
			<li>我是列表项4</li>
			<li id="single">我是列表项5</li>
			<li>我是列表项6</li>
			<li>我是列表项7</li>
			<li>我是列表项8</li>
		</ul>
	</body>
</html>

```

父子关系

```js
获取ul内部的所有子节点
console.log(ulNode.childNodes);//拿到ul所有的子节点 （文本  元素 注释）

获取ul内部的所有子元素节点
console.log(ulNode.children);//拿到ul所有的子元素节点，低级浏览器还包含注释

获取ul的第一个子节点
console.log(ulNode.firstChild);

获取ul的第一个子元素节点,但是只有高级浏览器认识
console.log(ulNode.firstElementChild);

获取ul的最后一个子节点
console.log(ulNode.lastChild);

获取ul的最后一个子元素节点,但是只有高级浏览器认识
console.log(ulNode.lastElementChild);
```

兄弟关系

```js
var liNode = document.querySelector('#single');

获取li的上一个兄弟节点
console.log(liNode.previousSibling);

获取li的上一个兄弟元素节点,但是只有高级浏览器认识
console.log(liNode.previousElementSibling);

获取li的下一个兄弟节点
console.log(liNode.nextSibling);

获取li的下一个兄弟元素节点,但是只有高级浏览器认识
console.log(liNode.nextElementSibling);
```

### 4. 创建节点的三种方式

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<p>我是一个段落</p>
		<button>添加h1</button>
	</body>
</html>

```

#### 4.1 动态添加节点

```js
<script type="text/javascript">
			window.onload = function(){
				var btn = document.querySelector('button');
				btn.onclick = function(){
					//第一种动态添加节点，元素的方式，以后不用，因为会覆盖原本有的元素
					document.write('<h1>我是标题</h1>');		
				}
			}
</script>
```

#### 4.2 使用innerHTML

> 说明：几个特殊元素的获取方式
>
> 1、html   `document.documentElement`
>
> 2、body `document.body`
>
> 3、head `document.head`

```js
//直接写=会发生覆盖，因为它是把body里面的 内容修改为'<h1>我是标题</h1>'
//如果不想修改，必须使用+=才能添加元素   
document.body.innerHTML += '<h1>我是标题</h1>';
document.body.innerHTML = document.body.innerHTML + '<h1>我是标题</h1>'
```

#### 4.3 使用方法创建节点

```js
//1、创建一个你想添加的元素   dom对象，但是创建好的这个对象并不在页面上
var h1Node = document.createElement('h1');
//2、把创建好的h1标签写内容
h1Node.innerHTML = '我是标题';
//3、经历完前两步，h1标签就已经准备好了，然后页面上想要看到，必须把h1添加给页面上已经存在的元素
document.body.appendChild(h1Node);//追加的意思就是末尾加
```

### 5. 创建列表添加

#### 5.1 获取列表渲染页面1

```js
<script type="text/javascript">
			window.onload = function(){
				//第一步：发送请求从后台获取数据
				//第二步：根据后台获取的数据动态创建列表
				//假设后台回来的数据，已经解析到一个数组当中
				var arr = ['赵丽颖','杨幂','迪丽热巴','戚薇','刘诗诗'];
				var str = '<ul>';
				for(var i = 0; i < arr.length; i++){
					str += '<li>'+ arr[i] +'</li>';
				}
				str += '</ul>'
				document.body.innerHTML += str;
			}
</script>
```

#### 5.2 获取列表渲染页面2

```js
<script type="text/javascript">
			window.onload = function(){
				//第一步：发送请求从后台获取数据
				//第二步：根据后台获取的数据动态创建列表
				var ulNode = document.createElement('ul');
				
				//循环创建li，并且给li添加内容，并且把li放到ul内部，组装完
				for(var i = 0; i < arr.length; i++){
					var liNode = document.createElement('li');
					liNode.innerHTML = arr[i];
					ulNode.appendChild(liNode);
				}
				
				//把组装好的ul 给放到页面上
				document.body.appendChild(ulNode);
			}
</script>
```

### 6. 节点的增删改

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<ul>
			<li>战狼2</li>
			<li>黑客帝国</li>
			<li>变形金刚</li>
			<li>金刚狼</li>
			<li>蜘蛛侠</li>
		</ul>
	</body>
</html>
```

#### 6.1 添加 

```js
//从末尾加   追加
var ulNode = document.querySelector('ul');
var liNode = document.createElement('li');
liNode.innerHTML = '上海堡垒';
ulNode.appendChild(liNode);
				
//从其他位置加
var ulNode = document.querySelector('ul');
var liNode = document.createElement('li');
liNode.innerHTML = '上海堡垒';
var liNodeOld = document.querySelector('li:nth-child(4)');
ulNode.insertBefore(liNode,liNodeOld);
```

#### 6.2 修改

```js
var ulNode = document.querySelector('ul');
var liNodeOld = document.querySelector('li:nth-child(4)');
var liNode = document.createElement('li');
liNode.innerHTML = '钢铁侠';
ulNode.replaceChild(liNode,liNodeOld);
```

#### 6.3 删除

```js
//删除节点
var ulNode = document.querySelector('ul');
var liNodeOld = document.querySelector('li:nth-child(4)');
ulNode.removeChild(liNodeOld);
				
//删除整个ul  下面两种方式都可以
document.body.removeChild(ulNode);
ulNode.parentNode.removeChild(ulNode);
```

### 7. 综合案例

触发回车之后，把表单的内容动态创建li标签，所有的li标签移入变色

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<input type="text" placeholder="请输入你喜欢的歌曲" />
		<ul>
			
		</ul>
		<script type="text/javascript">
			window.onload = function(){
				//回车之后，input内容获取添加li,页面发生变化
				//第一步：获取input标签
				var inputNode = document.querySelector('input');
				var ulNode = document.querySelector('ul');
				//第二步：对input添加回车事件
				inputNode.onkeyup = function(event){
					//第三步：回车之后做的事情
					if(event.keyCode === 13){
						//1、获取内容保存
						var content = inputNode.value;//获取表单类元素的内容，拿到的都是字符串
						if(content.trim()){
							//content一定不是空串和空白串
							//2、创建li
							var liNode = document.createElement('li');
							//3、把内容放到li内部
							liNode.innerHTML = content;
							//4、把li追加给ul
							ulNode.appendChild(liNode);
							liNode.onmouseenter = function(){
								this.style.backgroundColor = 'red';
							};
							liNode.onmouseleave= function(){
								this.style.backgroundColor = 'white';
							};
//							inputNode.value = '';

							//找到所有的li
//							//每加一个歌曲，都会从头到尾把所有的li重新添加一次事件，效率不高
//							var liNodes = document.querySelectorAll('li');
//							for(var i = 0; i < liNodes.length; i++){
//								liNodes[i].onmouseenter = function(){
//									this.style.backgroundColor = 'red';
//								};
//								liNodes[i].onmouseleave = function(){
//									this.style.backgroundColor = 'white';
//								}
//							}

						}else{
							//content要么是空串要么是空白串
							alert('歌曲名字不能为空');
//							inputNode.value = '';
						}
						inputNode.value = '';
					}
				}				
			}
		</script>
	</body>
</html>

```

## 四、Dom0/Dom1/Dom2/Dom3

前言：DOM(Document Object Model，文档对象模型)是针对HTML文档和XML(可扩展的标记语言)文档的一个API。DOM描绘了一个层次化的节点树，允许开发人员添加、移出和修改页面的某一部分，DOM脱胎于Netscape及微软公司创始的DHTML（动态HTML）。但现在它已经成为表现和操作页面标记的真正跨平台、语言中立的方式。

Netscape Navigator 4和IE4分别发布于1997年的6月和10月发布的DHTML，由于IE4和Netscape Navigator4分别支持不同的DHTML，为了统一标准，W3C开始制定DOM。1998年10月W3C总结了IE和 Navigator4的规范，制定了DOMLevel 1即DOM1，之前IE与Netscape的规范则被称为DOMLevel 0即DOM0。

+ Dom0
  + Dom0级事件具有极好的跨浏览器优势，会以最快的速度绑定。
  + 为某一个元素的同一个行为绑定不同的方法在行内会分别执行
  + 为某一个元素的同一个行为绑定不同的方法在script标签中后面的方法会覆盖前面的方法
  + 删除Dom0事件处理程序，只要将对应事件的属性设置为null即可
+ Dom1
  + Dom1一般只有设计规范没有具体实现，企业级应用无
+ Dom2
  + Dom2级事件是通过addEventListener绑定的事件，IE下的Dom2事件通过attachEvent绑定
  + 可以给某个元素的同一个行为绑定不同的方法在行内会分别执行
  + 删除Dom2事件处理程序通过removeEventListener
+ Dom3
  + Dom3级事件在Dom2级事件的基础上添加了更多的事件类型
  + 允许开发人员自定义一些事件

### 1 Dom0事件

绑定

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>04_DOM0-高级浏览器-绑定</title>
        <style>
            div {
                width: 200px;
                height: 200px;
                background-color: skyblue;
            }
        </style>
    </head>
    <body>
        <div id="d1"></div>

        <script>
            var div = document.getElementById('d1');

            div.onclick =function(){
                console.log(111);
            }
        </script>
    </body>
</html>
```

dom0高级浏览器中同一个对象 绑定同一个事件

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>05_DOM0-高级浏览器-绑定-同一个对象绑定同一个事件的执行顺序</title>
        <style>
            div {
                width: 100px;
                height: 100px;
                background-color: tomato;
            }
        </style>
    </head>
    <body>
        <div id="d1"></div>

        <script>

            // dom0高级浏览器中同一个对象 绑定同一个事件  那么会覆盖
            var div = document.getElementById('d1');

            div.onclick = function(){
                console.log(111);
            }

            div.onclick = function(){
                console.log(222);
            }
        </script>
    </body>
</html>
```

解绑

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>06_DOM0-高级浏览器-解绑</title>
        <style>
            div {
                width: 100px;
                height: 100px;
                background-color: #666;
            }
        </style>
    </head>
    <body>
        <div></div>
        <button>解绑</button>

        <script>
            var div = document.querySelector('div');

            div.onclick = function(){
                console.log(1111);
            }


            var btn = document.querySelector('button');

            btn.onclick = function(){
                div.onclick = null;
            }
        </script>
    </body>
</html>
```

### 2 Dom2事件

> 前言：dom2事件添加和解绑高低浏览器使用的方法是不同的

绑定方法1

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>10_DOM2-高级浏览器-绑定</title>
        <style>
            div {
                width: 100px;
                height: 100px;
                background-color: black;
            }
        </style>
    </head>
    <body>
        <div></div>

        <script>
            var div = document.querySelector('div');

            // （1）事件类型
            // （2）回调函数
            div.addEventListener('click',function(){
                console.log(1111);
            });
        </script>
    </body>
</html>
```

DOM2-高级浏览器-同一个对象绑定同一个事件的执行顺序

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>11_DOM2-高级浏览器-同一个对象绑定同一个事件的执行顺序</title>
        <style>
            div {
                width: 100px;
                height: 100px;
                background-color: aqua;
            }
        </style>
    </head>
    <body>
        <div></div>

        <script>

            // dom2高级浏览器 同一个对象绑定同一个事件的执行顺序是从上到下依次执行的
            var div = document.querySelector('div');

            div.addEventListener('click',function(){
                console.log(111);
            })

            div.addEventListener('click',function(){
                console.log(222);
            })
        </script>
    </body>
</html>
```

绑定方法2

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>12_DOM2-高级浏览器-绑定2</title>

        <style>
            div {
                width: 100px;
                height: 100px;
                background-color: darksalmon;
            }
        </style>
    </head>
    <body>
        <div></div>

        <script>
            var div = document.querySelector('div');

            function f1(){
                console.log(1111);
            }

            div.addEventListener('click',f1);
        </script>
    </body>
</html>
```

DOM2-高级浏览器-同一个对象绑定同一个事件的执行顺序

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>12_DOM2-高级浏览器-绑定2</title>

        <style>
            div {
                width: 100px;
                height: 100px;
                background-color: darksalmon;
            }
        </style>
    </head>
    <body>
        <div></div>

        <script>
            var div = document.querySelector('div');

            function f1(){
                console.log(1111);
            }

            div.addEventListener('click',f1);

            function f2(){
                console.log(2222);
            }
            div.addEventListener('click',f2);
        </script>
    </body>
</html>
```

解绑

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>14_DOM2-高级浏览器-解绑</title>
        <style>
            div {
                width: 100px;
                height: 100px;
                background-color: goldenrod;
            }
        </style>
    </head>
    <body>
        <div></div>
        <button>解绑</button>

        <script>
            var div = document.querySelector('div');


            function f1(){
                console.log(11111);
            }
            div.addEventListener('click',f1)

            var btn = document.querySelector('button');
            btn.addEventListener('click',function(){
                // 解绑的代码
                // 参数：（1）事件类型
                //      （2）事件的回调函数
                div.removeEventListener('click',f1)
            })
        </script>
    </body>
</html>
```

### 3 事件流

事件流：发生了事件之后的各个盒子的顺序

+ 捕获事件流（网景）   最终很少用几乎不用
+ 冒泡事件流（ie）        最终我们所用的事件传播都是冒泡
+ 标准DOM事件流      这个是我们现用的标准事件流，里面包含三个阶段： 有捕获  再去获取目标元素   最后冒泡，这个三个阶段当中的捕获和冒泡可以由程序员自己选择。但是通常情况我们都是使用默认 （冒泡）

![image-20241202154331641](./assets/image-20241202154331641.png)

#### 3.1、Dom0事件的事件流

+ 默认事件流

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>21_DOM0事件流-高级浏览器-</title>

        <style>
            .laoda {
                position: relative;
                width: 500px;
                height: 500px;
                border: 10px solid red;
            }

            .laoer {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 300px;
                height: 300px;
                border: 10px solid blue;
            }

            .laosan {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 100px;
                height: 100px;
                border: 10px solid green;
            }
        </style>


    </head>
    <body>
        <div class="laoda">
            <div class="laoer">
                <div class="laosan">

                </div>
            </div>
        </div>

        <script>
            var laoda = document.querySelector('.laoda');

            var laoer = document.querySelector('.laoer');

            var laosan = document.querySelector('.laosan');

            laoda.onclick = function(){
                console.log('laoda');
            }

            laoer.onclick = function(){
                console.log('laoer');
            }

            laosan.onclick = function(){
                console.log('laosan');
            }
        </script>
    </body>
</html>
```

整体事件流

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>22_DOM0事件流-高级浏览器-整体事件流</title>
        <style>
            .laoda {
                position: relative;
                width: 500px;
                height: 500px;
                background-color: red;
            }

            .laoer {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 300px;
                height: 300px;
                background-color: skyblue;
            }

            .laosan {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 100px;
                height: 100px;
                background-color: yellowgreen;
            }
        </style>
    </head>
    <body>
        <div class="laoda">
            <div class="laoer">
                <div class="laosan">

                </div>
            </div>
        </div>

        <script>
            var laoda = document.querySelector('.laoda');
            var laoer = document.querySelector('.laoer');
            var laosan = document.querySelector('.laosan');

            laoda.onclick = function(){
                console.log('laoda');
            }

            laoer.onclick =function(){
                console.log('laoer');
            }

            laosan.onclick = function(){
                console.log('laosan');
            }

            document.body.onclick = function(){
                console.log('body');
            }

            document.documentElement.onclick = function(){
                console.log('html');
            }

            document.onclick = function(){
                console.log('document');
            }

            window.onclick = function(){
                console.log('window');
            }
        </script>
    </body>
</html>
```

取消冒泡事件流3

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>21_DOM0事件流-高级浏览器-</title>

        <style>
            .laoda {
                position: relative;
                width: 500px;
                height: 500px;
                border: 10px solid red;
            }

            .laoer {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 300px;
                height: 300px;
                border: 10px solid blue;
            }

            .laosan {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 100px;
                height: 100px;
                border: 10px solid green;
            }
        </style>


    </head>
    <body>
        <div class="laoda">
            <div class="laoer">
                <div class="laosan">

                </div>
            </div>
        </div>

        <script>
            var laoda = document.querySelector('.laoda');

            var laoer = document.querySelector('.laoer');

            var laosan = document.querySelector('.laosan');

            laoda.onclick = function(){
                console.log('laoda');
            }

            laoer.onclick = function(event){
                console.log('laoer');
                event.cancelBubble = true;
            }

            laosan.onclick = function(event){
                console.log('laosan');
                // 方法1
                // event.cancelBubble = true;

                // 方法2
                // event.stopPropagation();
                
                // 方法3
                event.stopImmediatePropagation();
                
            }
        </script>
    </body>
</html>
```

#### 3.2、Dom2事件的事件流

##### 3.2.1、冒泡事件流

+ 默认事件流

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>28_DOM2事件流-高级浏览器-</title>
        <style>
            .laoda {
                position: relative;
                width: 500px;
                height: 500px;
                background-color: red;
            }

            .laoer {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 300px;
                height: 300px;
                background-color: skyblue;
            }

            .laosan {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 100px;
                height: 100px;
                background-color: yellowgreen;
            }
        </style>
    </head>
    <body>
        <div class="laoda">
            <div class="laoer">
                <div class="laosan">

                </div>
            </div>
        </div>

        <script>
            var laoda = document.querySelector('.laoda');
            var laoer = document.querySelector('.laoer');
            var laosan = document.querySelector('.laosan');

            laoda.addEventListener('click',function(){
                console.log('laoda');
            })

            laoer.addEventListener('click',function(){
                console.log('laoer');
            })

            laosan.addEventListener('click',function(){
                console.log('laosan');
            })
        </script>
    </body>
</html>
```

整体事件流

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>28_DOM2事件流-高级浏览器-</title>
        <style>
            .laoda {
                position: relative;
                width: 500px;
                height: 500px;
                background-color: red;
            }

            .laoer {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 300px;
                height: 300px;
                background-color: skyblue;
            }

            .laosan {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 100px;
                height: 100px;
                background-color: yellowgreen;
            }
        </style>
    </head>
    <body>
        <div class="laoda">
            <div class="laoer">
                <div class="laosan">

                </div>
            </div>
        </div>

        <script>
            var laoda = document.querySelector('.laoda');
            var laoer = document.querySelector('.laoer');
            var laosan = document.querySelector('.laosan');

            laoda.addEventListener('click',function(){
                console.log('laoda');
            })

            laoer.addEventListener('click',function(){
                console.log('laoer');
            })

            laosan.addEventListener('click',function(){
                console.log('laosan');
            })

            document.body.addEventListener('click',function(){
                console.log('body');
            })

            document.documentElement.addEventListener('click',function(){
                console.log('html');
            })

            document.addEventListener('click',function(){
                console.log('document');
            })
        </script>
    </body>
</html>
```

取消冒泡

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>28_DOM2事件流-高级浏览器-</title>
        <style>
            .laoda {
                position: relative;
                width: 500px;
                height: 500px;
                background-color: red;
            }

            .laoer {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 300px;
                height: 300px;
                background-color: skyblue;
            }

            .laosan {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 100px;
                height: 100px;
                background-color: yellowgreen;
            }
        </style>
    </head>
    <body>
        <div class="laoda">
            <div class="laoer">
                <div class="laosan">

                </div>
            </div>
        </div>

        <script>
            var laoda = document.querySelector('.laoda');
            var laoer = document.querySelector('.laoer');
            var laosan = document.querySelector('.laosan');

            laoda.addEventListener('click',function(){
                console.log('laoda');
            })

            laoer.addEventListener('click',function(){
                console.log('laoer');
            })

            laosan.addEventListener('click',function(event){
                console.log('laosan');
                // event.cancelBubble = true;
                // event.stopPropagation();
                event.stopImmediatePropagation();
            })
        </script>
    </body>
</html>
```

##### 3.2.2、捕获事件流

+ 捕获事件流

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>31_DOM2事件流-高级浏览器-捕获事件流</title>
        <style>
            .laoda {
                position: relative;
                width: 500px;
                height: 500px;
                background-color: red;
            }

            .laoer {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 300px;
                height: 300px;
                background-color: skyblue;
            }

            .laosan {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 100px;
                height: 100px;
                background-color: yellowgreen;
            }
        </style>
    </head>
    <body>
        <div class="laoda">
            <div class="laoer">
                <div class="laosan">

                </div>
            </div>
        </div>

        <script>
            var laoda = document.querySelector('.laoda');
            var laoer = document.querySelector('.laoer');
            var laosan = document.querySelector('.laosan');

            laoda.addEventListener('click',function(){
                console.log('laoda');
            },true);

            laoer.addEventListener('click',function(){
                console.log('laoer');
            },true);

            laosan.addEventListener('click',function(){
                console.log('laosan');
            },true);
        </script>
    </body>
</html>
```

整体事件流

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>31_DOM2事件流-高级浏览器-捕获事件流</title>
        <style>
            .laoda {
                position: relative;
                width: 500px;
                height: 500px;
                background-color: red;
            }

            .laoer {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 300px;
                height: 300px;
                background-color: skyblue;
            }

            .laosan {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 100px;
                height: 100px;
                background-color: yellowgreen;
            }
        </style>
    </head>
    <body>
        <div class="laoda">
            <div class="laoer">
                <div class="laosan">

                </div>
            </div>
        </div>

        <script>
            var laoda = document.querySelector('.laoda');
            var laoer = document.querySelector('.laoer');
            var laosan = document.querySelector('.laosan');

            laoda.addEventListener('click',function(){
                console.log('laoda');
            },true);

            laoer.addEventListener('click',function(){
                console.log('laoer');
            },true);

            laosan.addEventListener('click',function(){
                console.log('laosan');
            },true);

            document.body.addEventListener('click',function(){
                console.log('body');
            },true);

            document.documentElement.addEventListener('click',function(){
                console.log('html');
            },true);

            document.addEventListener('click',function(){
                console.log('document');
            },true);
        </script>
    </body>
</html>
```

取消捕获

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>31_DOM2事件流-高级浏览器-捕获事件流</title>
        <style>
            .laoda {
                position: relative;
                width: 500px;
                height: 500px;
                background-color: red;
            }

            .laoer {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 300px;
                height: 300px;
                background-color: skyblue;
            }

            .laosan {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%,-50%);
                width: 100px;
                height: 100px;
                background-color: yellowgreen;
            }
        </style>
    </head>
    <body>
        <div class="laoda">
            <div class="laoer">
                <div class="laosan">

                </div>
            </div>
        </div>

        <script>
            var laoda = document.querySelector('.laoda');
            var laoer = document.querySelector('.laoer');
            var laosan = document.querySelector('.laosan');

            laoda.addEventListener('click',function(event){
                console.log('laoda');
                // event.cancelBubble = true;
                // event.stopPropagation();
                event.stopImmediatePropagation();
            },true);

            laoer.addEventListener('click',function(){
                console.log('laoer');
            },true);

            laosan.addEventListener('click',function(){
                console.log('laosan');
            },true);
        </script>
    </body>
</html>
```

总结：dom0事件及低级浏览器的dom2事件（没有第三个参数）都是只有冒泡，以后我们用的最多的也是冒泡，捕获几乎不用，高级浏览器的dom2事件可以根据第三个参数选择是捕获还是冒泡，一般我们都不写，默认是冒泡

### 4 事件委派

#### 4.1 什么是事件委派

+ 事件委派也叫做事件委托也叫做事件代理

+ 事件委派过程当中依赖了事件冒泡
+ 事件冒泡的好处就是可以进行事件委派
+ **把子元素的事件监听添加给父（祖先）元素，把子元素发生的事件委托给父元素进行处理**

#### 4.2 事件委派用法

+ 什么时候用?

  + 当一个元素内部子元素（儿子）很多，并且每个子元素（儿子）都要添加相同的事件的时候，我们可以使用事件委派来提高效率，节省内存
  + 出现新添加的东西，并且新添加的东西要和老的拥有同样的行为；此时我们就想事件委派；不用事件委派，老的身上会有想要的行为，而新添加的没有

+ 用法？

  + 事件委派的做法： 给父元素添加事件监听，不给元素本身添加，事件发生后通过event的target属性去找真正发生事件的目标元素进行处理

+ 好处？

  + 事件委派的好处：可以大大降低内存的占用，并且可以提高效率。

+ 总结

  ​	事件委派其实是借用事件冒泡去做的，因为事件冒泡导致内部所有的元素发生事件都会冒泡到祖先身上，我们不在子元素身上去添加事件监听和处理，而是在共同的祖先身上去添加，让祖先去处理子元素发生的事件；祖先去处理其实就是通过事件对象当中的target 去获取到真正发生事件的子元素；对子元素进行处理

+ 事件委派1

  + 普通移入变色

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<ul>
			<li>我是列表项1</li>
			<li>我是列表项2</li>
			<li>我是列表项3</li>
			<li>我是列表项4</li>
			<li>我是列表项5</li>
			<li>我是列表项6</li>
			<li>我是列表项7</li>
			<li>我是列表项8</li>
		</ul>
		<script type="text/javascript">
			window.onload = function() {
				var liNodes = document.querySelectorAll('li');
				for (var i = 0; i < liNodes.length; i++) {
					liNodes[i].onmouseover = function() {
						this.style.backgroundColor = 'hotpink';
					};
					liNodes[i].onmouseout = function() {
						this.style.backgroundColor = 'white';
					};
				}
			}
		</script>
	</body>
</html>
```

事件委派变色

```html
window.onload = function(){
				//2、事件委派写法（子元素（儿子）很多）
				//事件监听添加给共有的父（祖先）元素
				//事件发生在子元素（儿子）身上的时候，会自动冒泡到父元素（爹）身上
				//父元素（爹）感受到事件发生后，再回过头去找到发生事件的子元素（儿子）
				// 进行处理
				var ulNode = document.querySelector('ul');
				ulNode.onmouseover = function(e){
					//找到真正发生事件的儿子     目标元素
					//目标元素是藏在事件对象当中的
					//事件对象当中target属性就是发生事件的目标元素
					// （代表的是最内部的一个）
					console.log(e);
					if(e.target.nodeName === 'LI'){//不加if有可能拿到的就是爹
						//这个判断事件委派一般都会有，为了确保目标元素是我们找到的那个元素
						e.target.style.backgroundColor = 'hotpink';
					}
				};		
				ulNode.onmouseout = function(e){
					if(e.target.nodeName === 'LI'){
						e.target.style.backgroundColor = 'white';
					}
				};
			}
```

移入标签不是最内层标签

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<ul>
			<li>我是列表项1</li>
			<li>我是列表项2</li>
			<li>我是列表项3</li>
			<li>我是列表项4</li>
			<li>我是列表项5</li>
			<li>我是列表项6</li>
			<li>我是列表项7</li>
			<li><span>我是列表项8</span></li>
		</ul>
	
		
		<script type="text/javascript">
			window.onload = function(){
				var ulNode = document.querySelector('ul');
				ulNode.onmouseover = function(e){
					//找到真正发生事件的儿子     目标元素
					//目标元素是藏在事件对象当中的
					//事件对象当中target属性就是发生事件的目标元素（代表的是最内部的一个）
					console.log(e);
					if(e.target.nodeName === 'LI'){//不加if有可能拿到的就是爹
						//这个判断事件委派一般都会有，为了确保目标元素是我们找到的那个元素
						e.target.style.backgroundColor = 'hotpink';
					}else if(e.target.parentElement.nodeName === 'LI'){
						e.target.parentElement.style.backgroundColor = 'hotpink';
					}
					
				};
				
				ulNode.onmouseout = function(e){
					if(e.target.nodeName === 'LI'){
						e.target.style.backgroundColor = 'white';
					}else if(e.target.parentElement.nodeName === 'LI'){
						e.target.parentElement.style.backgroundColor = 'white';
					}
				};
			}
		</script>
	</body>
</html>
```

事件委派2

+ 普通使用

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<ul>
			<li>我是列表项1</li>
			<li>我是列表项2</li>
			<li>我是列表项3</li>
			<li>我是列表项4</li>
			<li>我是列表项5</li>
			<li>我是列表项6</li>
			<li>我是列表项7</li>
			<li>我是列表项8</li>
		</ul>
		
		<button>点击添加</button>
		
		<script type="text/javascript">
			window.onload = function(){
				//本来有一些，然后还可能去动态添加一些新的
				//老的和新的都要有相同的行为效果
				//此时就想事件委派
//				//1、先让原来的li可以移入变色
				var liNodes = document.querySelectorAll('li');
				var btn = document.querySelector('button');
				var ulNode = document.querySelector('ul');
				
				for(var i = 0; i < liNodes.length; i++){
					liNodes[i].onmouseover = function(){
						this.style.backgroundColor = 'hotpink';
					};
					
					liNodes[i].onmouseout = function(){
						this.style.backgroundColor = 'white';
					};
				}
				
				//2、点击按钮添加新的
				btn.onclick = function(){
					var liNode = document.createElement('li');
					liNode.innerHTML = '我是新的';
					ulNode.appendChild(liNode);
					liNode.onmouseover = function(){
						this.style.backgroundColor = 'hotpink';
					};
					liNode.onmouseout = function(){
						this.style.backgroundColor = 'white';
					};
				}
			}
		</script>
	</body>
</html>

```

事件委派

```html

		<script type="text/javascript">
			window.onload = function(){
				//本来有一些，然后还可能去动态添加一些新的
				//老的和新的都要有相同的行为效果
				//此时就想事件委派
//				//1、先让老的可以移入变色
				var liNodes = document.querySelectorAll('li');
				var btn = document.querySelector('button');
				var ulNode = document.querySelector('ul');
				//事件委派的写法
				btn.onclick = function(){
					var liNode = document.createElement('li');
					liNode.innerHTML = '我是新的';
					ulNode.appendChild(liNode);
				}
				
				ulNode.onmouseover= function(e){
					if(e.target.nodeName === 'LI'){
						e.target.style.backgroundColor = 'hotpink';
					}
				};
				
				ulNode.onmouseout = function(e){
					if(e.target.nodeName === 'LI'){
						e.target.style.backgroundColor = 'white';
					}
				};
			}
		</script>
```

### 5 两对移入移出区别

+ `onmouseover/onmouseout`     如果涉及到事件切换或者冒泡必须使用双o

  如果是一个父子元素模型，对父元素添加移入和移出，当鼠标移入父元素里面的子元素的时候，事件会移出然后再移入。也就是说事件元素会有切换；事件委派的时候，必须使用这一对，大部分的时候我们使用的事件流都是冒泡，冒泡一定会涉及到事件的切换；

  如果涉及到事件委派 那么就要使用双o

+ `onmouseenter/onmouseleave`

  如果是一个父子元素模型，对父元素添加移入和移出，当鼠标移入父元素里面的子元素的时候，
  事件并没有移出然后再移入。也就是说事件元素没有切换；

+ 企业级开发中大部分使用的是onmouseenter/onmouseleave 因为不会发生事件切换  不会影响动态效果

  使用双o在部分浏览器下会发生卡顿现象。如果使用冒泡必须使用双o

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			#box{
				width: 300px;
				height: 300px;
				background-color: red;
			}
			#box1{
				width: 150px;
				height: 150px;
				background-color: green;
			}
		</style>
	</head>
	<body>
		<div id="box">
			<div id="box1"></div>
		</div>
		
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				//如果从外部元素移入到内部元素有事件切换，可以区分出不同元素的
//				box.onmouseover = function(){
//					console.log('移入')
//				};
//				
//				box.onmouseout= function(){
//					console.log('移出')
//				};
				
				//如果从外部元素移入到内部元素没有事件切换，认为内部元素和外部元素就是同一个
				box.onmouseenter = function(){
					console.log('移入')
				};
				
				box.onmouseleave= function(){
					console.log('移出')
				};
			}
		</script>
	</body>
</html>
```

### 6 案例练习

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<table>
			<tr>
				<th>姓名</th>
				<th>年龄</th>
				<th>操作</th>
			</tr>
			<tr>
				<td>马一</td>
				<td>18</td>
				<td>
					<a href="javascript:;">删除</a>
				</td>
			</tr>
			<tr>
				<td>马二</td>
				<td>18</td>
				<td>
					<a href="javascript:;">删除</a>
				</td>
			</tr>
			<tr>
				<td>马三</td>
				<td>18</td>
				<td>
					<a href="javascript:;">删除</a>
				</td>
			</tr>
		</table>
		
		<input type="text" placeholder="请输入学生姓名"/> <br />
		<input type="text" placeholder="请输入学生年龄"/> <br />
		<input type="button" value="确认添加"/>
		
		
		<script type="text/javascript">
			window.onload = function(){
				//先搞添加
				//获取按钮，添加点击事件
				var inputNodes = document.querySelectorAll('input');
				var tbodyNode = document.querySelector('tbody');
				inputNodes[2].onclick = function(){
					var username = inputNodes[0].value;
					var age = inputNodes[1].value;
					
					if(username.trim()&&age.trim()){
						//username和age拿到的都不是空串或者空白串
						var trNode = document.createElement('tr');
						//往tr当中加入td是学生名字
						var tdUsername = document.createElement('td');
						tdUsername.innerHTML = username;
						trNode.appendChild(tdUsername);
						//往tr当中加入td是学生年龄
						var tdAge = document.createElement('td');
						tdAge.innerHTML = age;
						trNode.appendChild(tdAge);
						//往tr当中加入td是删除操作
						var tdOperate = document.createElement('td');
						tdOperate.innerHTML = '<a href="javascript:;">删除</a>';
						trNode.appendChild(tdOperate);
						//把tr放到table当中，但是切记tr的爹是tbody
						tbodyNode.appendChild(trNode);
					}else{
						alert('学生姓名或年龄不能为空')
						
					}
					inputNodes[0].value = '';
					inputNodes[1].value = '';
					
				}
				
				//再搞删除
				tbodyNode.onclick = function(event){
					event = event || window.event;
					var target = event.target || event.srcElement;
					if(target.nodeName === 'A'){
						//点的是哪个a，就把和这个a相关的tr给删除
						tbodyNode.removeChild(target.parentNode.parentNode); 
					} 
				}
			}
		</script>
	</body>
</html>

```



## 五 Bom

Browser Object Model是浏览器对象模型，它提供了一系列对象用于与浏览器窗口进行交互，浏览器对象模型提供了独立与内容的，可以与浏览器窗口进行互动的对象结构，Bom由多个对象构成，其中代表浏览器窗口的window对象是Bom对象的顶层对象，其他对象都是该对象的子对象。

![image-20241203113020601](./assets/image-20241203113020601.png)

### 1. window对象（Bom的顶级对象）

window，顾名思义，窗口对象。它表示整个浏览器窗口，主要用来操作浏览器窗口。同时， window对象还是 ECMAScript 中的 Global 对象，因而所有全局变量和全局函数都是它的属性，且所有原生的构造函数及其他函数也都存在于它的命名空间下。

+ var  a;   window.a;

+ function  fn(){}    window.fn();

+ document    window.document

+ window.onload

+ alert('提示信息')

+ confirm("确认信息")  ***************

+ prompt("弹出输入框")

+ open("url地址"，“_blank或_self”）　　*******************

+ window.onresize

```js
window.onresize = function(){
		//也是一个事件，浏览器窗口发生大小改变的时候这个事件函数就会自动执行
		console.log(document.documentElement.clientWidth);//固定拿视口宽度的
		console.log(document.documentElement.clientHeight);//固定拿视口宽度的
};
```

window.onscroll  *********************

```js
window.onscroll = function(){//系统滚动事件
		console.log('滚');
}
```



### 2 location对象-浏览器的地址

```js
console.log(window.location.href);
window.location.href = 'https://www.baidu.com';

location.hostname 返回 web 主机的域名

location.pathname 返回当前页面的路径和文件名

location.port 返回 web 主机的端口 （80 或 443）

location.portocol 返回页面使用的web协议。 http:或https:
```

### 3 history对象   管历史记录

history对象包含有关用户的访问历史记录

- length 返回浏览器历史列表中的 URL 数量
- forward() 加载 history 列表中的下一个 URL
- `back()` 加载 history 列表中的上一个 URL
- `go()` 加载 history 列表中的某个具体页面
- history.go(0)    刷新当前页面
- history.go(-1)    后退一页
- history.go(1)    前进一页

```js
<a href="javascript:history.back()">上一页</a>
<a href="javascript:history.forward()">下一页</a>
<a href="javascript:window.history.go(-1)">指定页</a>//回到指定的历史记录  0代表当前页   负数代表前面的页  正数代表后面的页
```

### 4 navigator   管浏览器的版本内核信息

navigator对象用于提供与用户浏览器相关的信息

- appCodeName 属性返回浏览器的代码名
- appName 属性返回浏览器的名称
- cookieEnabled 属性返回指明浏览器中是否启用cookie的布尔值
- platform 属性返回运行浏览器的操作系统平台
- appVersion 属性返回浏览器的平台和版本信息
- `userAgent` 属性返回用户浏览器发送服务器的user-agent头部的值
- language: "zh-CN"  判断用户浏览器语言设置

### 5. screen 

screen对象包含有关客户端显示屏幕的信息

- width 属性返回显示器屏幕的宽度
- height 属性返回显示器屏幕的高度
- availHeight 属性返回显示屏幕的高度 (除 Windows 任务栏之外)
- availWidth 属性返回显示屏幕的宽度 (除 Windows 任务栏之外)

### 6. document对象 文档对象

- document 对象是 Window 对象的一部分
- 可通过 window.document 属性对其进行访问
- 每个载入浏览器的 HTML 文档都会生成 document 对象
- document 对象与它所包含的各种节点构成了早期的文档对象模型（DOM 0级）
- document：包含整个 HTML 文档，可被用来访问文档内容及其所有页面元素



## 六、鼠标的位置

### 1 鼠标的三种位置

```js
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			#box{
				width: 300px;
				height: 300px;
				margin: 50px;
				background-color: red;
			}
			body{
				height: 4000px;
			}
		</style>
	</head>
	<body>
		<div id="box">
		</div>
		<script type="text/javascript">
			var box = document.getElementById('box');
			box.onclick = function(e) {
				//鼠标的位置也是存在于事件对象当中
				e = e || window.event;
				console.log(e);
			}
		</script>
	</body>
</html>
```

总结：

+ offsetX   offsetY    

  拿的是鼠标相对**自身元素**的水平距离和垂直距离   相对的是自身元素左上角（以自身元素左上角为原点）


+ clientX& clientY    

  拿的是鼠标相对**视口**的 水平距离和垂直距离  相对的是视口的左上角（以视口左上角为原点）

+ pageX pageY           

  拿的是鼠标相对**页面（第一屏）**的水平距离和垂直距离   相对的是页面的左上角（以页面左上角为原点） 

### 2 鼠标跟随移动

```js
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			img{
				position: absolute;
				left: 0;
				top: 0;
				display: block;
				width: 100px;
				height: 50px;
			}
			
		</style>
	</head>
	<body>
		<img src="img/1.jpg" alt="" />
		<script type="text/javascript">
			window.onload = function(){
				//鼠标移动事件，移动一下，移动事件触发的次数是n次
				//必须通过console打印去确定事件触发了多少次
				var imgNode = document.querySelector('img');
				document.onmousemove = function(e){
//					console.log('移动')
//                  鼠标的位置和图片定位相对的都是视口的原点位置
					//拿到鼠标的位置，就是图片要移动的位置
					e = e || window.event;
					imgNode.style.left = e.clientX + 'px';
					imgNode.style.top = e.clientY + 'px';
				}
			}
		</script>
	</body>
</html>

```

### 3. 定时器

+ 单次定时器（延迟定时）

  一般用来做延迟效果   定时炸弹

  + 案例：求出结果延迟5秒打印 

```js
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>	
		<button>点击清除定时器</button>
		
		<script type="text/javascript">
			window.onload = function(){
				//延迟定时器就是用来做延迟效果的
				var a = 10;
				var b = 20;
				var c = a + b;
	//			console.log(c);			
				//5秒之后再去打印这个结果			
				//设置延迟定时器
				var timer = setTimeout(function(){
					console.log(c);
				},5000);//延迟的时间以毫秒为单位,定时器返回的都是定时器设置的编号，这个编号对清除定时器有用
					
//				console.log(timer);
				//清除延迟定时器
				var btn = document.querySelector('button');
				btn.onclick = function(){
					clearTimeout(timer);//参数代表的是设置定时器返回的定时器编号
				}				
			}
		</script>
	</body>
</html>
```

循环定时器的设置和删除

和循环类似都是为了重复去做一件事     闹钟

+ 案例：每隔3秒打印 老马

```js
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<button>点击清除</button>
		<script type="text/javascript">
			var timer = setInterval(function(){
				console.log('i love you~');
			},2000);
					
			//循环定时器清除
			var btn = document.querySelector('button');
			btn.onclick = function(){
				clearInterval(timer);
			}
			//无论是延迟定时器还是循环定时器，清除的时候都需要保存设置定时器的编号
			//定义保存定时器的编号的变量，一定要定义成全局变量
			//定时器编号的变量必须是全局变量，否则某些场合没办法清除定时器	
		</script>
	</body>
</html>

```

- 案例2：打印10次大哥之后清除定时器

```js
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<button>点击清除</button>
		<script type="text/javascript">
			//设置循环定时器
			//当打印次数10次，然后就不打印了
			var n = 0;
			var timer = null;
			
			timer = setInterval(function(){
				console.log('老马~');
				n++;
				if(n === 10){
					clearInterval(timer);
				}
			},2000);
		</script>
	</body>
</html>
```

- 万年历

```js
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<span></span>
		<script type="text/javascript">
			window.onload = function(){
				function getDateAndTimeNow(){
					var date = new Date();
					var year = date.getFullYear();
					var month = date.getMonth() + 1;
					var day = date.getDate();
					var time = date.toLocaleTimeString();
					return '现在是：' + year + '年' + month + '月' + day + '日 '+ time;
				}
				var spanNode = document.querySelector('span');
				setInterval(function(){
					spanNode.innerHTML = getDateAndTimeNow();
				},1000);
			}
		</script>
	</body>
</html>

```

- 阅读协议

```js
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<input type="button" value="确认(5s)"  disabled="disabled"/>
		
		<script type="text/javascript">
			window.onload = function(){
				var n = 5;
				var inputNode = document.querySelector('input');
				var timer = null;
				timer = setInterval(function(){
					n--;
					if(n <= 0){
						clearInterval(timer);
						inputNode.value = '确认';
						inputNode.disabled = false;
					}else{
						inputNode.value = '确认('+ n +'s)';
					}
				},1000);
			}
		</script>
	</body>
</html>
```

定时器有时候是不准的（同步和异步）

+ 单线程
  + JavaScript是一门单线程的语言，因此，JavaScript在同一个时间只能做一件事，单线程意味着，如果在同个时间有多个任务的话，这些任务就需要进行排队，前一个任务执行完，才会执行下一个任务
+ 为什么js设计是单线程
  + JavaScript的单线程，与它的用途是有很大关系，我们都知道，JavaScript作为浏览器的脚本语言，主要用来实现与用户的交互，利用JavaScript，我们可以实现对DOM的各种各样的操作，如果JavaScript是多线程的话，一个线程在一个DOM节点中增加内容，另一个线程要删除这个DOM节点，那么这个DOM节点究竟是要增加内容还是删除呢？这会带来很复杂的同步问题，因此，JavaScript是单线程的
+ 同步任务
  + 同步任务是指在主线程上排队执行的任务，只有前一个任务执行完毕，才能继续执行下一个任务，当我们打开网站时，网站的渲染过程，比如元素的渲染，其实就是一个同步任务
+ 异步任务
  + 异步任务是指不进入主线程，而进入任务队列的任务，只有任务队列通知主线程，某个异步任务可以执行了，该任务才会进入主线程，当我们打开网站时，像图片的加载，音乐的加载，其实就是一个异步任务
+ 定时器管理模块
+ 队列
+ js的代码是从上到下依次执行的 
+ 先会执行同步 再执行异步

```js
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<script type="text/javascript">			
			var a = 100;		
			console.log('赛马');
			
			setTimeout(function(){
				console.log('老马');
			},4000)
			
			for(var i = 0; i < 50000; i++){
				for(var j = 0; j < 50000; j++){
					a++;
				}
			}
		</script>
	</body>
</html>

```

面试题：

```js
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
	</head>
	<body>
		<script type="text/javascript">
			var a = 100;
			console.log('赛马');
			
			setTimeout(function(){
				console.log('老马');
			},4000)
			
			setTimeout(function(){
				console.log('中马');
			},2000)
			
			for(var i = 0; i < 50000; i++){
				for(var j = 0; j < 50000; j++){
					a++;
				}
			}
		</script>
	</body>
</html>
```

## 七、案例

### 1. 获取样式

#### 1.1 js获取style中的样式

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="utf-8">
		<title></title>
		<style type="text/css">
			#box {
				position: absolute;
				left: 100px;
				top: 100px;
				width: 200px;
				height: 200px;
				background-color: red;
			}
		</style>
	</head>
	<body>
		<div id="box">
		</div>
		<script>
			var d = document.getElementById('box');
			console.log(d.style.width);
			console.log(d.style.backgroundColor);
		</script>
	</body>
</html>
```

#### 1.2 Client系列   只读

只能获取不能设置

+ **clientWidth **拿的是盒子   内容 + padding的宽
+ **clientHeight**拿的是盒子   内容 + padding的高
+ **clientLeft**     拿的是盒子左边框大小
+ **clientTop**      拿的是盒子上边框大小

#### 1.3 Offset系列    只读

+ **offsetWidth**  
  + 拿的是盒子 内容 + padding + border的宽
+ **offsetHeight** 
  + 拿的是盒子   内容 + padding + border的高
+ **offsetLeft**      
  + 拿的是元素的偏移量：可以认为就是拿的绝对定位left值
  + 切记如果进行offsetLeft的值进行加法运算不允许添加px
+ **offsetTop**       
  + 拿的是元素的偏移量：可以认为就是拿的绝对定位top值

#### 1.4 Scroll系列

+ **scrollWidth   只读**
  + 当内容比盒子小的时候，拿的是盒子的clientWidth
  + 当内容比盒子大的时候，拿的是内容的offsetWidth + 盒子的一侧内边距
  + document.documentElement.scrollWidth   
+ **scrollHeight  只读**
  + 当内容比盒子小的时候，拿的是盒子的clientHeight
  + 当内容比盒子大的时候，拿的是内容的offsetHeight + 盒子的一侧内边距
  + document.documentElement.scrollHeight  
+ **scrollTop可读可写**
  + 拿的是盒子内容向上滚动的距离
  + document.documentElement.scrollTop
+ **scrollLeft可读可写**
  + 拿的是盒子内容向左滚动的距离
  + document.documentElement.scrollLeft

#### 1.5 总结

1. 元素的大小：宽和高的获取：以后我们拿元素的宽和高，先看元素有没有边框，如果没有边框，那么

   clientWidth和offsetWidth是一样的，如果有边框，看你需要不，需要的话就用offsetWidth 

   不需要就用clientWidth; scrollWidth几乎不用

2. 元素的位置（偏移量）的获取：以后需要获取元素的位置直接通过offsetLeft和offsetTop去获取，但是注意相对的参照元素是谁；（和绝对定位参照类似）

3. 视口宽高求法（固定的）

   1. document.documentElement.clientWidth
   2. document.documentElement.clientHeight

#### 1.6 案例

+ 导航栏跟随

```html
<!DOCTYPE html>
<html lang="zh-CN">
    <head>
        <meta charset="UTF-8" />
        <title>09_案例练习-导航栏跟随</title>
        <style>
            * {
                margin: 0;
                padding: 0;
            }
            div {
                position: absolute;
                width: 1366px;
                height: 160px;
                background-color: #ccc;
                text-align: center;
                line-height: 160px;

            }

            input {
                width: 700px;
                height: 40px;
                border: 1px solid orangered;
                border-radius: 20px;
                outline: none;
            }
        </style>
    </head>
    <body style="height: 3000px;">
        <div>
            <input type="text">
        </div>

        <script>
            // 如果滚动条滚动了 一个视口的高度 那么就将div固定在最上面

            var div = document.querySelector('div');


            document.onscroll = function(){
                // 滚动的距离
                var scroll_dis = document.documentElement.scrollTop;

                // 视口的高度
                // var vp_height = document.documentElement.clientHeight;

                if(scroll_dis >= 100){
                    div.style.position = 'fixed';
                }else {
                    div.style.position = 'static';
                }

            }

        </script>
    </body>
</html>
```

- 盒子来回移动

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			#box{
				position: absolute;
				left: 0;
				top: 0;
				width: 100px;
				height: 80px;
				background-color: red;
			}
		</style>
	</head>
	<body>
		<div id="box"></div>
		
		<script type="text/javascript">
			//求出盒子最新的位置，设置给盒子的left 就能让盒子动
			// 盒子的新位置  = 盒子的原始位置  + 盒子要移动的距离差
			
			var box = document.getElementById('box');
//			setTimeout(function(){
//				//第一步：拿到盒子原来的位置
//				var eleX = box.offsetLeft;
//				//第二步：求出现在准备要走的位置
//				var lastX = eleX + 50;
//				//第三步：把算出来的位置设置给box
//				box.style.left = lastX + 'px';
//				
//			},3000)

			var step = 3;
			setInterval(function(){
				//第一步：拿到盒子原来的位置
				var eleX = box.offsetLeft;
				//第二步：求出现在准备要走的位置
				var lastX = eleX + step;
				
				//在判定临界值，当达到左右临界的时候，往相反方向去走
				if(lastX > document.documentElement.clientWidth - box.offsetWidth){
					lastX = document.documentElement.clientWidth - box.offsetWidth;
					step = -3;
				}else if(lastX < 0){
					lastX = 0;
					step = 3;
				}
				
				
				//第三步：把算出来的位置设置给box
				box.style.left = lastX + 'px';
			},16)	
		</script>
	</body>
</html>

```

### 2. 系统滚动条的控制

html和body这两个元素overflow的scroll属性，控制着系统的滚动条，系统的滚动条有两个，一个是body身上的，一个是document身上的。我们平时看到的那个滚动条是document身上的。如果我们想要控制系统滚动条哪个显示哪个关闭分以下情况：

+ 单独的给body或者html 设置overflow:scroll  滚动条打开的全部都是document的
+ 如果两个元素同时设置overflow属性，body设置的是scroll,html设置是hidden,那么document的滚动条被关闭，body身上的滚动条会打开，相反，body身上被关闭，document身上的被打开
+ **如果两个元素同时设置overflow:hidden；那么系统的两个滚动条全部被关闭**
+ 如果两个都设置overflow:scroll,那么html会打开document身上的，而body会打开自己身上的滚动条

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			html{
				width: 500px;
				height: 500px;
				border: 10px solid black;
				overflow: scroll;
			}
			
			body{
				width: 300px;
				height: 300000px;
				border: 10px solid blue;
				overflow: scroll;
			}
			/* 企业级开发中常用写法
			 html,body{
			 		height:100%;    
					overflow:hidden; 			
			 }
			 */
		</style>
	</head>
	<body>
		<div id="box">
			<div id="box1"></div>
		</div>
	</body>
</html>
```

### 3 鼠标拖拽基础

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			#box{
				position: absolute;
				left: 0;
				top: 0;
				width: 150px;
				height: 80px;
				background-color: red;
			}
		</style>
	</head>
	<body>
		<div id="box"></div>
		
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				
				box.onmousedown = function(e){
					e = e || window.event;
					//按下的时候获取元素的初始位置和鼠标的初始位置
					var eleX = box.offsetLeft;
					var eleY = box.offsetTop;
					
					var startX = e.clientX;
					var startY = e.clientY;
					
					box.onmousemove = function(e){
						e = e || window.event;
						//可以获取鼠标的结束位置
						var endX = e.clientX;
						var endY = e.clientY;
						//求出鼠标的距离差
						var disX = endX - startX;
						var disY = endY - startY;
						//求出元素移动的最终位置  =  元素的初始位置  + 鼠标的距离差
						var lastX = eleX + disX;
						var lastY = eleY + disY;
						//把求出来的最终位置设置给元素
						box.style.left = lastX + 'px';
						box.style.top = lastY + 'px';
					};
					
					box.onmouseup = function(){
						box.onmousemove = box.onmouseup = null;
					}
					
				}
				
			}
		</script>
	</body>
</html>
```

基础拖拽问题：

+ 鼠标拖动过快，会跑出元素，元素就不动


​       因为计算机跟不上你的速度，跑出盒子，盒子不动，因为事件添加在盒子身上，跑出去后事件就不在盒子身上触发了。包括在外部鼠标抬起，也是解绑不了盒子上的事件的，因为鼠标抬起也是在盒子身上添加的；解决：移动事件和抬起事件，最好添加给document

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			#box{
				position: absolute;
				left: 0;
				top: 0;
				width: 150px;
				height: 80px;
				background-color: red;
			}
		</style>
	</head>
	<body>
		<div id="box"></div>
		
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				
				box.onmousedown = function(e){
					e = e || window.event;
					//按下的时候获取元素的初始位置和鼠标的初始位置
					var eleX = box.offsetLeft;
					var eleY = box.offsetTop;
					
					var startX = e.clientX;
					var startY = e.clientY;
					
					document.onmousemove = function(e){
						e = e || window.event;
						//可以获取鼠标的结束位置
						var endX = e.clientX;
						var endY = e.clientY;
						//求出鼠标的距离差
						var disX = endX - startX;
						var disY = endY - startY;
						//求出元素移动的最终位置  =  元素的初始位置  + 鼠标的距离差
						var lastX = eleX + disX;
						var lastY = eleY + disY;
						//把求出来的最终位置设置给元素
						box.style.left = lastX + 'px';
						box.style.top = lastY + 'px';
					};
					
					document.onmouseup = function(){
						document.onmousemove = document.onmouseup = null;
					}				
				}	
			}
		</script>
	</body>
</html>
```

在盒子当中写上文字，拖拽先选中文字，在拖拽，文字跟着走，盒子不动，放手盒子会瞬间到放手的位置

因为浏览器有默认行为，拖拽文字就是一个默认行为。解决：取消浏览器的默认行为

取消浏览器默认行为根据事件添加方式不同而不同

- dom0事件，那么在事件回调当中写上return false；
- dom2事件, 在事件回调当中添加e.preventDefault()；

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			#box{
				position: absolute;
				left: 0;
				top: 0;
				width: 150px;
				height: 80px;
				background-color: red;
			}
		</style>
	</head>
	<body>
		<div id="box">张三</div>
		
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				
				box.onmousedown = function(e){
					e = e || window.event;
					//按下的时候获取元素的初始位置和鼠标的初始位置
					var eleX = box.offsetLeft;
					var eleY = box.offsetTop;
					
					var startX = e.clientX;
					var startY = e.clientY;
					
					document.onmousemove = function(e){
						e = e || window.event;
						//可以获取鼠标的结束位置
						var endX = e.clientX;
						var endY = e.clientY;
						//求出鼠标的距离差
						var disX = endX - startX;
						var disY = endY - startY;
						//求出元素移动的最终位置  =  元素的初始位置  + 鼠标的距离差
						var lastX = eleX + disX;
						var lastY = eleY + disY;
						//把求出来的最终位置设置给元素
						box.style.left = lastX + 'px';
						box.style.top = lastY + 'px';
					};				
					document.onmouseup = function(){
						box.onmousemove = box.onmouseup = null;
					}
					return false;
				}	
			}
		</script>
	</body>
</html>
```

### 4 鼠标拖拽添加临界值

```html
window.onload = function(){
				var box = document.getElementById('box');
				box.onmousedown = function(e){
					e = e || window.event;
					//按下的时候获取元素的初始位置和鼠标的初始位置
					var eleX = box.offsetLeft;
					var eleY = box.offsetTop;
					var startX = e.clientX;
					var startY = e.clientY;
					//全局捕获
					box.setCapture&&box.setCapture();//只有低版本浏览器才会用到全局捕获
					document.onmousemove = function(e){
						e = e || window.event;
						//可以获取鼠标的结束位置
						var endX = e.clientX;
						var endY = e.clientY;
						//求出鼠标的距离差
						var disX = endX - startX;
						var disY = endY - startY;
						//求出元素移动的最终位置  =  元素的初始位置  + 鼠标的距离差
						var lastX = eleX + disX;
						var lastY = eleY + disY;
						
						
						//添加临界值
						if(lastX > document.documentElement.clientWidth - box.offsetWidth){
							lastX = document.documentElement.clientWidth - box.offsetWidth
						}else if(lastX < 0){
							lastX = 0;
						}
						
						if(lastY > document.documentElement.clientHeight - box.offsetHeight){
							lastY = document.documentElement.clientHeight - box.offsetHeight
						}else if(lastY < 0){
							lastY = 0;
						}
						
						//把求出来的最终位置设置给元素
						box.style.left = lastX + 'px';
						box.style.top = lastY + 'px';
					};
					document.onmouseup = function(){
						document.onmousemove = document.onmouseup = null;
						box.releaseCapture&&box.releaseCapture();//低版本浏览器释放全局捕获
						
					}
					return false;
				}
			}
```

### 5 鼠标拖拽吸附效果

```html
window.onload = function(){
				var box = document.getElementById('box');
				box.onmousedown = function(e){
					e = e || window.event;
					//按下的时候获取元素的初始位置和鼠标的初始位置
					var eleX = box.offsetLeft;
					var eleY = box.offsetTop;
					var startX = e.clientX;
					var startY = e.clientY;
					//全局捕获
					box.setCapture&&box.setCapture();//只有低版本浏览器才会用到全局捕获
					document.onmousemove = function(e){
						e = e || window.event;
						//可以获取鼠标的结束位置
						var endX = e.clientX;
						var endY = e.clientY;
						//求出鼠标的距离差
						var disX = endX - startX;
						var disY = endY - startY;
						//求出元素移动的最终位置  =  元素的初始位置  + 鼠标的距离差
						var lastX = eleX + disX;
						var lastY = eleY + disY;
						
						
						//添加临界值
						if(lastX > document.documentElement.clientWidth - box.offsetWidth - 50){
							lastX = document.documentElement.clientWidth - box.offsetWidth
						}else if(lastX < 50){
							lastX = 0;
						}
						
						if(lastY > document.documentElement.clientHeight - box.offsetHeight - 50){
							lastY = document.documentElement.clientHeight - box.offsetHeight
						}else if(lastY < 50){
							lastY = 0;
						}
						
						//把求出来的最终位置设置给元素
						box.style.left = lastX + 'px';
						box.style.top = lastY + 'px';
					};
					document.onmouseup = function(){
						document.onmousemove = document.onmouseup = null;
						box.releaseCapture&&box.releaseCapture();//低版本浏览器释放全局捕获
						
					}
					return false;
				}
			}
```

### 6 添加碰撞效果

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			#box{
				position: absolute;
				left: 0;
				top: 0;
				width: 150px;
				height: 80px;
				background-color: red;
			}
			
			img{
				position: absolute;
				left: 0;
				top: 0;
				bottom: 0;
				right: 0;
				margin: auto;
				width: 200px;
				height: 100px;
			}
		</style>
	</head>
	<body>
		<div id="box">老马</div>
		<img src="img/1.jpg" alt="" />
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				var imgNode = document.querySelector('img');
				box.onmousedown = function(e){
					e = e || window.event;
					//按下的时候获取元素的初始位置和鼠标的初始位置
					var eleX = box.offsetLeft;
					var eleY = box.offsetTop;
					var startX = e.clientX;
					var startY = e.clientY;
					//全局捕获
					box.setCapture&&box.setCapture();//只有低版本浏览器才会用到全局捕获
					document.onmousemove = function(e){
						e = e || window.event;
						//可以获取鼠标的结束位置
						var endX = e.clientX;
						var endY = e.clientY;
						//求出鼠标的距离差
						var disX = endX - startX;
						var disY = endY - startY;
						//求出元素移动的最终位置  =  元素的初始位置  + 鼠标的距离差
						var lastX = eleX + disX;
						var lastY = eleY + disY;
						
						
						//添加临界值
						if(lastX > document.documentElement.clientWidth - box.offsetWidth - 50){
							lastX = document.documentElement.clientWidth - box.offsetWidth
						}else if(lastX < 50){
							lastX = 0;
						}
						
						if(lastY > document.documentElement.clientHeight - box.offsetHeight - 50){
							lastY = document.documentElement.clientHeight - box.offsetHeight
						}else if(lastY < 50){
							lastY = 0;
						}
						
						//把求出来的最终位置设置给元素
						box.style.left = lastX + 'px';
						box.style.top = lastY + 'px';
						
						//设置元素位置之后，然后判断是否发生碰撞
						var boxL = lastX + box.offsetWidth;//求盒子在图片左侧的位置+自身宽度
						var imgL = imgNode.getBoundingClientRect().left;//专门求元素相对视口的位置
                      
						var boxT = lastY + box.offsetHeight;
						var imgT = imgNode.getBoundingClientRect().top;
                      
						var boxR = lastX;
						var imgR = imgNode.getBoundingClientRect().left + imgNode.offsetWidth;
                      
						var boxB = lastY;
						var imgB = imgNode.getBoundingClientRect().top + imgNode.offsetHeight;
						
						if(boxL < imgL || boxT < imgT || boxR > imgR  || boxB > imgB){
							//碰不到
							imgNode.src = 'img/1.jpg';
						}else{
							//碰到了
							imgNode.src = 'img/2.jpg';
						}
						
					};
					document.onmouseup = function(){
						document.onmousemove = document.onmouseup = null;
						box.releaseCapture&&box.releaseCapture();//低版本浏览器释放全局捕获
						
					}
					return false;
				}
			}
		</script>
	</body>
</html>
```

### 7 添加自定义滚动条

我们的页面架构首先要清楚

​      页面的最外层是document,紧接着是初始包含块，html， body，其次是我们的元素，我们禁止了系统的滚动条，（因为各大浏览器的系统滚动条风格不一，有可能会影响我们的页面布局），所以在body当中我们一般会有最外的一个盒子模拟body区域，在这个盒子的右侧会定位一个盒子模拟滚动条

+ 原始页面

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			html,body{
				height: 100%;
				overflow: hidden;
			}
			
			#wrap{
				position: relative;
				width: 100%;
				height: 100%;
				overflow: hidden;
			}
			
			#wrap .scrollBar{
				position: absolute;
				right: 0;
				top: 0;
				width: 30px;
				height: 100%;
				background-color: hotpink;
				border-left: 1px solid greenyellow;
				border-right: 1px solid greenyellow;
			}
			
			#wrap .scrollBar .scrollIn{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				top: 0;
				width: 26px;
				height: 100px;
				background-color: deepskyblue;
			}
		</style>
	</head>
	<body>
		<div id="wrap">
			<div class="scrollBar">
				<div class="scrollIn"></div>
			</div>
		</div>
		<script type="text/javascript">
		</script>
	</body>
</html>
```

- js实现

```html
	<script type="text/javascript">
			//让滚动条滑块先动起来
			window.onload = function(){
				var scrollIn = document.querySelector('#wrap .scrollBar .scrollIn');
				scrollIn.onmousedown = function(e){
					e = e || window.event;
					//按下的时候获取元素的初始位置和鼠标的初始位置
					var eleY = scrollIn.offsetTop;
					var startY = e.clientY;
					//全局捕获
					scrollIn.setCapture&&scrollIn.setCapture();//只有低版本浏览器才会用到全局捕获
					document.onmousemove = function(e){
						e = e || window.event;
						//可以获取鼠标的结束位置
						var endY = e.clientY;
						//求出鼠标的距离差
						var disY = endY - startY;
						//求出元素移动的最终位置  =  元素的初始位置  + 鼠标的距离差
						var lastY = eleY + disY;
						
						//添加临界值
						if(lastY > document.documentElement.clientHeight -scrollIn.offsetHeight){
							lastY = document.documentElement.clientHeight - scrollIn.offsetHeight
						}else if(lastY < 0){
							lastY = 0;
						}
						//把求出来的最终位置设置给元素
						scrollIn.style.top = lastY + 'px';
					};
					document.onmouseup = function(){
						document.onmousemove = document.onmouseup = null;
						scrollIn.releaseCapture&&scrollIn.releaseCapture();//低版本浏览器释放全局捕获
					}
					return false;
				}
			}
		</script>
```

### 8. 滚动条带内容移动

+ 设置内容

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			html,body{
				height: 100%;
				overflow: hidden;
			}
			
			#wrap{
				position: relative;
				width: 100%;
				height: 100%;
				overflow: hidden;
			}
			
			#wrap .content{
				position: absolute;
				left: 0;
				top: 0;
			}
			
			
			#wrap .scrollBar{
				position: absolute;
				right: 0;
				top: 0;
				width: 30px;
				height: 100%;
				background-color: hotpink;
				border-left: 1px solid greenyellow;
				border-right: 1px solid greenyellow;
			}
			
			#wrap .scrollBar .scrollIn{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				top: 0;
				width: 26px;
				height: 100px;
				background-color: deepskyblue;
			}
		</style>
	</head>
	<body>
		<div id="wrap">
			
			<div class="content"></div>
			
			
			<div class="scrollBar">
				<div class="scrollIn"></div>
			</div>
		</div>
		<script type="text/javascript">
			//让滚动条滑块先动起来
			window.onload = function(){
				var scrollIn = document.querySelector('#wrap .scrollBar .scrollIn');
				var content = document.querySelector('#wrap .content');
				
				//模拟内容，给网页上写点内容
				for(var i = 0; i < 200; i++){
					content.innerHTML += i + '<br>';
//					content.innerHTML = content.innerHTML +  i + '<br>'
				}
				
				scrollIn.onmousedown = function(e){
					e = e || window.event;
					//按下的时候获取元素的初始位置和鼠标的初始位置
					var eleY = scrollIn.offsetTop;
					var startY = e.clientY;
					//全局捕获
					scrollIn.setCapture&&scrollIn.setCapture();//只有低版本浏览器才会用到全局捕获
					document.onmousemove = function(e){
						e = e || window.event;
						//可以获取鼠标的结束位置
						var endY = e.clientY;
						//求出鼠标的距离差
						var disY = endY - startY;
						//求出元素移动的最终位置  =  元素的初始位置  + 鼠标的距离差
						var lastY = eleY + disY;
						
						//添加临界值
						if(lastY > document.documentElement.clientHeight - scrollIn.offsetHeight){
							lastY = document.documentElement.clientHeight - scrollIn.offsetHeight
						}else if(lastY < 0){
							lastY = 0;
						}
						//把求出来的最终位置设置给元素
						scrollIn.style.top = lastY + 'px';
					};
					document.onmouseup = function(){
						document.onmousemove = document.onmouseup = null;
						scrollIn.releaseCapture&&scrollIn.releaseCapture();//低版本浏览器释放全局捕获
					}
					return false;
				}
			}
		</script>
	</body>
</html>	
```

滚动条长度设置（注意样式中原本定死的滚动条）

+ 自定义滚动条的万能比例：
  滑块的高度 / 滑槽的高度 = 滑槽的高度 / 内容的高度 = 滑块滚动距离 / 内容的滚动距离 

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			html,body{
				height: 100%;
				overflow: hidden;
			}
			
			#wrap{
				position: relative;
				width: 100%;
				height: 100%;
				overflow: hidden;
			}
			
			#wrap .content{
				position: absolute;
				left: 0;
				top: 0;
			}
			
			
			#wrap .scrollBar{
				position: absolute;
				right: 0;
				top: 0;
				width: 30px;
				height: 100%;
				background-color: hotpink;
				border-left: 1px solid greenyellow;
				border-right: 1px solid greenyellow;
			}
			
			#wrap .scrollBar .scrollIn{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				top: 0;
				width: 26px;
				/*height: 100px;*/
				background-color: deepskyblue;
			}
		</style>
	</head>
	<body>
		<div id="wrap">
			
			<div class="content"></div>
			
			
			<div class="scrollBar">
				<div class="scrollIn"></div>
			</div>
		</div>
		<script type="text/javascript">
			//让滚动条滑块先动起来
			window.onload = function(){
				var scrollIn = document.querySelector('#wrap .scrollBar .scrollIn');
				var content = document.querySelector('#wrap .content');
				
				
				//模拟内容，给网页上写点内容
				for(var i = 0; i < 100; i++){
					content.innerHTML += i + '<br>';
//					content.innerHTML = content.innerHTML +  i + '<br>'
				}
				
				//设置滑块的高度
//				自定义滚动条的万能比例：
//				滑块的高度 / 滑槽的高度 = 滑槽的高度 / 内容的高度 = 滑块滚动距离 / 内容的滚动距离 
				var scale = document.documentElement.clientHeight / content.offsetHeight;
				var scrollHeight = document.documentElement.clientHeight * scale;
				scrollIn.style.height = scrollHeight + 'px';
				
				scrollIn.onmousedown = function(e){
					e = e || window.event;
					//按下的时候获取元素的初始位置和鼠标的初始位置
					var eleY = scrollIn.offsetTop;
					var startY = e.clientY;
					//全局捕获
					scrollIn.setCapture&&scrollIn.setCapture();//只有低版本浏览器才会用到全局捕获
					document.onmousemove = function(e){
						e = e || window.event;
						//可以获取鼠标的结束位置
						var endY = e.clientY;
						//求出鼠标的距离差
						var disY = endY - startY;
						//求出元素移动的最终位置  =  元素的初始位置  + 鼠标的距离差
						var lastY = eleY + disY;
						
						//添加临界值
						if(lastY > document.documentElement.clientHeight - scrollIn.offsetHeight){
							lastY = document.documentElement.clientHeight - scrollIn.offsetHeight
						}else if(lastY < 0){
							lastY = 0;
						}
						//把求出来的最终位置设置给元素
						scrollIn.style.top = lastY + 'px';
					};
					document.onmouseup = function(){
						document.onmousemove = document.onmouseup = null;
						scrollIn.releaseCapture&&scrollIn.releaseCapture();//低版本浏览器释放全局捕获
					}
					return false;
				}
			}
		</script>
	</body>
</html>
```

- 滚动条和内容联动（注意方向）

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			html,body{
				height: 100%;
				overflow: hidden;
			}
			
			#wrap{
				position: relative;
				width: 100%;
				height: 100%;
				overflow: hidden;
			}
			
			#wrap .content{
				position: absolute;
				left: 0;
				top: 0;
			}
			
			
			#wrap .scrollBar{
				position: absolute;
				right: 0;
				top: 0;
				width: 30px;
				height: 100%;
				background-color: hotpink;
				border-left: 1px solid greenyellow;
				border-right: 1px solid greenyellow;
			}
			
			#wrap .scrollBar .scrollIn{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				top: 0;
				width: 26px;
				/*height: 100px;*/
				background-color: deepskyblue;
			}
		</style>
	</head>
	<body>
		<div id="wrap">
			
			<div class="content"></div>
			
			
			<div class="scrollBar">
				<div class="scrollIn"></div>
			</div>
		</div>
		<script type="text/javascript">
			//让滚动条滑块先动起来
			window.onload = function(){
				var scrollIn = document.querySelector('#wrap .scrollBar .scrollIn');
				var content = document.querySelector('#wrap .content');
				
				
				//模拟内容，给网页上写点内容
				for(var i = 0; i < 200; i++){
					content.innerHTML += i + '<br>';
//					content.innerHTML = content.innerHTML +  i + '<br>'
				}
				
				//设置滑块的高度
//				自定义滚动条的万能比例：
//				滑块的高度 / 滑槽的高度 = 滑槽的高度 / 内容的高度 = 滑块滚动距离 / 内容的滚动距离 
				var scale = document.documentElement.clientHeight / content.offsetHeight;
				var scrollHeight = document.documentElement.clientHeight * scale;
				scrollIn.style.height = scrollHeight + 'px';
				
				scrollIn.onmousedown = function(e){
					e = e || window.event;
					//按下的时候获取元素的初始位置和鼠标的初始位置
					var eleY = scrollIn.offsetTop;
					var startY = e.clientY;
					//全局捕获
					scrollIn.setCapture&&scrollIn.setCapture();//只有低版本浏览器才会用到全局捕获
					document.onmousemove = function(e){
						e = e || window.event;
						//可以获取鼠标的结束位置
						var endY = e.clientY;
						//求出鼠标的距离差
						var disY = endY - startY;
						//求出元素移动的最终位置  =  元素的初始位置  + 鼠标的距离差
						var lastY = eleY + disY;
						
						//添加临界值
						if(lastY > document.documentElement.clientHeight - scrollIn.offsetHeight){
							lastY = document.documentElement.clientHeight - scrollIn.offsetHeight
						}else if(lastY < 0){
							lastY = 0;
						}
						//把求出来的最终位置设置给元素
						scrollIn.style.top = lastY + 'px';
						//添加内容滚动逻辑
//						滑槽的高度 / 内容的高度 = 滑块滚动距离 / 内容的滚动距离 
						var contentDis = lastY / scale;
						content.style.top = -contentDis + 'px';
						
						
					};
					document.onmouseup = function(){
						document.onmousemove = document.onmouseup = null;
						scrollIn.releaseCapture&&scrollIn.releaseCapture();//低版本浏览器释放全局捕获
					}
					return false;
				}
			}
		</script>
	</body>
</html>
```

### 9. 滚轮事件基础

区分上下

+ ie/chrome : mousewheel(dom2的标准模式)/onmousewheel（dom0）

​                 event.wheelDelta

​                      上：120

​                      下：-120

​		      上和下指的是滚轮的方向

+ firefox: DOMMouseScroll(dom2的标准模式)

​                 event.detail

​                      上：-3

​                      下：3

​                      上和下指的是滚轮的方向

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			#box{
				width: 300px;
				height: 300px;
				background-color: red;
			}
		</style>
	</head>
	<body>
		<div id="box"></div>
		
		
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				//IE/CHROME
				box.addEventListener('mousewheel',scrollMove);
				//fireFox
				box.addEventListener('DOMMouseScroll',scrollMove);
				
				//与其讲滚轮事件不如说在讲怎么区分滚轮是往下还是往上
				//兼容性去处理回调函数
				var flag = true;
				function scrollMove(e){
					e = e || window.event;
					if(e.wheelDelta){
						//ie或者chrome
						if(e.wheelDelta > 0){
							//往上
							flag = true;
						}else{
							//往下
							flag = false;
						}
						
					}else if(e.detail){
						//火狐
						if(e.detail > 0){
							//往下
							flag = false;
						}else{
							//往上
							flag = true;
						}
					}
					if(flag){
						//不管什么浏览器，一定是往上滚的
						box.style.height = box.offsetHeight - 10 + 'px';
						
					}else{
						//不管什么浏览器，一定是往下滚的
						box.style.height = box.offsetHeight + 10 + 'px';
					}
				}
			}
		</script>
	</body>
</html>
```

### 10. 自定义滚动条添加滚轮事件

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			
			html,body{
				height: 100%;
				overflow: hidden;
			}
			
			#wrap{
				position: relative;
				width: 100%;
				height: 100%;
				overflow: hidden;
			}
			
			#wrap .content{
				position: absolute;
				left: 0;
				top: 0;
			}
			
			
			#wrap .scrollBar{
				position: absolute;
				right: 0;
				top: 0;
				width: 30px;
				height: 100%;
				background-color: hotpink;
				border-left: 1px solid greenyellow;
				border-right: 1px solid greenyellow;
			}
			
			#wrap .scrollBar .scrollIn{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				top: 0;
				width: 26px;
				/*height: 100px;*/
				background-color: deepskyblue;
			}
		</style>
	</head>
	<body>
		<div id="wrap">

			<div class="content"></div>


			<div class="scrollBar">
				<div class="scrollIn"></div>
			</div>
		</div>
		<script type="text/javascript">
			//让滚动条滑块先动起来
			window.onload = function() {
				var scrollIn = document.querySelector('#wrap .scrollBar .scrollIn');
				var content = document.querySelector('#wrap .content');


				//模拟内容，给网页上写点内容
				for (var i = 0; i < 200; i++) {
					content.innerHTML += i + '<br>';
			      //content.innerHTML = content.innerHTML +  i + '<br>'
				}

				//设置滑块的高度
				//				自定义滚动条的万能比例：
				//				滑块的高度 / 滑槽的高度 = 滑槽的高度 / 内容的高度 = 滑块滚动距离 / 内容的滚动距离 
				var scale = document.documentElement.clientHeight / content.offsetHeight;
				var scrollHeight = document.documentElement.clientHeight * scale;
				scrollIn.style.height = scrollHeight + 'px';


				//拖拽滑块相关的
				scrollIn.onmousedown = function(e) {
					e = e || window.event;
					//按下的时候获取元素的初始位置和鼠标的初始位置
					var eleY = scrollIn.offsetTop;
					var startY = e.clientY;
					//全局捕获
					scrollIn.setCapture && scrollIn.setCapture(); //只有低版本浏览器才会用到全局捕获
					document.onmousemove = function(e) {
						e = e || window.event;
						//可以获取鼠标的结束位置
						var endY = e.clientY;
						//求出鼠标的距离差
						var disY = endY - startY;
						//求出元素移动的最终位置  =  元素的初始位置  + 鼠标的距离差
						var lastY = eleY + disY;

						//添加临界值
						if (lastY > document.documentElement.clientHeight - scrollIn.offsetHeight) {
							lastY = document.documentElement.clientHeight - scrollIn.offsetHeight
						} else if (lastY < 0) {
							lastY = 0;
						}
						//把求出来的最终位置设置给元素
						scrollIn.style.top = lastY + 'px';
						//添加内容滚动逻辑
						//滑槽的高度 / 内容的高度 = 滑块滚动距离 / 内容的滚动距离 
						var contentDis = lastY / scale;
						content.style.top = -contentDis + 'px';


					};
					document.onmouseup = function() {
						document.onmousemove = document.onmouseup = null;
						scrollIn.releaseCapture && scrollIn.releaseCapture(); //低版本浏览器释放全局捕获
					}
					return false;
				}

				//滚动滚轮相关的
				//IE/CHROME
				document.addEventListener('mousewheel', scrollMove);
				//fireFox
				document.addEventListener('DOMMouseScroll', scrollMove);
				//与其讲滚轮事件不如说在讲怎么区分滚轮是往下还是往上
				//兼容性去处理回调函数
				var flag = true;

				function scrollMove(e) {
					e = e || window.event;
					if (e.wheelDelta) {
						//ie或者chrome
						if (e.wheelDelta > 0) {
							//往上
							flag = true;
						} else {
							//往下
							flag = false;
						}

					} else if (e.detail) {
						//火狐
						if (e.detail > 0) {
							//往下
							flag = false;
						} else {
							//往上
							flag = true;
						}
					}

					if (flag) {
						//不管什么浏览器，一定是往上滚的
						//往上滚   滑块往上跑   内容往下跑
						//滑槽的高度 / 内容的高度 = 滑块滚动距离 / 内容的滚动距离 
						var lastY = scrollIn.offsetTop - 10;
						if (lastY < 0) {
							lastY = 0;
						}
						scrollIn.style.top = lastY + 'px';
						var contentDis = -scrollIn.offsetTop / scale;
						content.style.top = contentDis + 'px';
					} else {
						//不管什么浏览器，一定是往下滚的
						//往下滚   滑块往吓跑    内容往上跑
						var lastY = scrollIn.offsetTop + 10;
						if (lastY > document.documentElement.clientHeight scrollIn.offsetHeight) {
							lastY = document.documentElement.clientHeight - scrollIn.offsetHeight
						}
						scrollIn.style.top = lastY + 'px';
						var contentDis = -scrollIn.offsetTop / scale;
						content.style.top = contentDis + 'px';
					}

				}

			}
		</script>
	</body>
</html>
```

### 11. 轮播图逻辑点击按钮

原始页面：

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			ul,li{
				list-style: none;
			}
			
			img{
				display: block;
				/*vertical-align: middle;*/
			}
			
			a{
				text-decoration: none;
			}
			
			input{
				outline: none;
			}
			
			.clearFix:after{
				content: '';
				display: table;
				clear: both;
			}
			
			#box{
				position: relative;
				width: 600px;
				height: 300px;
				margin: 50px auto;
				overflow: hidden;
			}
			
			#box .list{
				width: 3000px;
				height: 300px;
			}
			
			#box .list li{
				float: left;
				width: 600px;
				height: 300px;
			}
			
			#box .list li img{
				width: 600px;
				height: 300px;
			}
			
			
			#box span{
				position: absolute;
				top: 50%;
				transform: translateY(-50%);
				width: 50px;
				height: 100px;
				background-color: rgba(200,200,200,.7);
				font-size: 50px;
				text-align: center;
				line-height: 100px;
				color: white;
				opacity: 0;
				transition: opacity 2s;
			}
			#box .left{
				left: 0;
			}
			#box .right{
				right: 0;
			}
			
			#box .iconList{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				bottom: 10px;
				overflow: hidden;
			}
			
			#box .iconList li{
				float: left;
				width: 40px;
				height: 40px;
				margin-right: 10px;
				border-radius: 50%;
				background-color: gray;
			}
			
			#box .iconList li.current{
				background-color: red;
			}
			
			
		</style>
	</head>
	<body>
		<div id="box">
			
			<ul class="list">
				<li><img src="img/1.jpg"/></li>
				<li><img src="img/2.jpg"/></li>
				<li><img src="img/3.jpg"/></li>
				<li><img src="img/4.jpg"/></li>
				<li><img src="img/5.jpg"/></li>
			</ul>
			
			<span class="left">  <  </span>
			<span class="right">  >  </span>
			
			
			<ul class="iconList">
				<li class="current"></li>
				<li></li>
				<li></li>
				<li></li>
				<li></li>
			</ul>
		</div>
		
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				var spanNodes = document.querySelectorAll('#box span');
					
				//移入
				box.onmouseenter= function(){
					spanNodes[0].style.opacity = 1;
					spanNodes[1].style.opacity = 1;
				};
				//移出
				box.onmouseleave = function(){
					spanNodes[0].style.opacity = 0;
					spanNodes[1].style.opacity = 0;
				};
			}
		</script>
	</body>
</html>
```

- 手动点击更换图片

```js
     //点击右侧按钮图片动起来
	 spanNodes[1].onclick = function(){
             //可以求出目前ul所在的位置
             var startX = ulNode.offsetLeft;
             //也可以知道移动的距离差 -600
             var disX = -600;
             //我们就可以求出点击一次移动的最终位置
             var lastX = startX + disX;
             //把求出的最终位置设置给ul,这样点击就已经能轮播了，但是是瞬变轮播
             ulNode.style.left = lastX + 'px';
 }
```

- 点击平滑切换

```js
				var ulNode = document.querySelector('#box .list');
				var timeAll = 600;//点击一次移动一张图片的距离所需要的总时间
				var stepTime = 20;//每都一步所需要的的时间
				var timer = null;
				//点击右侧按钮图片动起来
				spanNodes[1].onclick = function(){
					//可以求出目前ul所在的位置
					var startX = ulNode.offsetLeft;
					//也可以知道移动的距离差 -600
					var disX = -600;
					//我们就可以求出点击一次移动的最终位置
					var lastX = startX + disX;
					//把求出的最终位置设置给ul,这样点击就已经能轮播了，但是是瞬变轮播
					//如果要变成滑动就不能这样做，我们得让这个-600慢慢一步一步走；
//					ulNode.style.left = lastX + 'px';
//					用循环定时器模拟过度效果
					//求出每一步走的距离
					var stepDis = disX / (timeAll / stepTime);
					timer = setInterval(function(){
						var left = ulNode.offsetLeft + stepDis;
						//当慢慢移动到最后和瞬间移动到最后距离一样的时候，我们就清除定时器
						if(left === lastX){
							clearInterval(timer);
						}
						ulNode.style.left = left + 'px';
					},stepTime);
					
				}
				
				//点击左侧按钮
				spanNodes[0].onclick = function(){
					//可以求出目前ul所在的位置
					var startX = ulNode.offsetLeft;
					//也可以知道移动的距离差 -600
					var disX = 600;
					//我们就可以求出点击一次移动的最终位置
					var lastX = startX + disX;
					//把求出的最终位置设置给ul,这样点击就已经能轮播了，但是是瞬变轮播
					//如果要变成滑动就不能这样做，我们得让这个-600慢慢一步一步走；
//					ulNode.style.left = lastX + 'px';
//					用循环定时器模拟过度效果
					//求出每一步走的距离
					var stepDis = disX / (timeAll / stepTime);
					timer = setInterval(function(){
						var left = ulNode.offsetLeft + stepDis;
						//当慢慢移动到最后和瞬间移动到最后距离一样的时候，我们就清除定时器
						if(left === lastX){
							clearInterval(timer);
						}
						ulNode.style.left = left + 'px';
					},stepTime);
					
				}
```

- 封装优化

```js
				var ulNode = document.querySelector('#box .list');
				var timeAll = 600;//点击一次移动一张图片的距离所需要的总时间
				var stepTime = 20;//每都一步所需要的的时间
				var timer = null;
				//点击右侧按钮图片动起来
				spanNodes[1].onclick = function(){
					move(true);
				}
				//点击左侧按钮
				spanNodes[0].onclick = function(){
					move(false);
				}
				
				function move(flag){
					if(flag){
						var disX = -600;
					}else{
						var disX = 600;
					}
					//可以求出目前ul所在的位置
					var startX = ulNode.offsetLeft;
					//我们就可以求出点击一次移动的最终位置
					var lastX = startX + disX;
					//把求出的最终位置设置给ul,这样点击就已经能轮播了，但是是瞬变轮播
					//如果要变成滑动就不能这样做，我们得让这个-600慢慢一步一步走；
					//ulNode.style.left = lastX + 'px';
					//用循环定时器模拟过度效果
					//求出每一步走的距离
					var stepDis = disX / (timeAll / stepTime);
					timer = setInterval(function(){
						var left = ulNode.offsetLeft + stepDis;
						//当慢慢移动到最后和瞬间移动到最后距离一样的时候，我们就清除定时器
						if(left === lastX){
							clearInterval(timer);
						}
						ulNode.style.left = left + 'px';
					},stepTime);
				}
```

### 12. 无限循环点击轮播

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			ul,li{
				list-style: none;
			}
			
			img{
				display: block;
				/*vertical-align: middle;*/
			}
			
			a{
				text-decoration: none;
			}
			
			input{
				outline: none;
			}
			
			.clearFix:after{
				content: '';
				display: table;
				clear: both;
			}
			
			#box{
				position: relative;
				width: 600px;
				height: 300px;
				margin: 50px auto;
				overflow: hidden;
			}
			
			#box .list{
				position: absolute;
				left: -600px;
				top: 0;
				width: 4200px;
				height: 300px;
			}
			
			#box .list li{
				float: left;
				width: 600px;
				height: 300px;
			}
			
			#box .list li img{
				width: 600px;
				height: 300px;
			}
			
			
			#box span{
				position: absolute;
				top: 50%;
				transform: translateY(-50%);
				width: 50px;
				height: 100px;
				background-color: rgba(200,200,200,.7);
				font-size: 50px;
				text-align: center;
				line-height: 100px;
				color: white;
				opacity: 0;
				transition: opacity 2s;
			}
			#box .left{
				left: 0;
			}
			#box .right{
				right: 0;
			}
			
			#box .iconList{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				bottom: 10px;
				overflow: hidden;
			}
			
			#box .iconList li{
				float: left;
				width: 40px;
				height: 40px;
				margin-right: 10px;
				border-radius: 50%;
				background-color: gray;
			}
			
			#box .iconList li.current{
				background-color: red;
			}
			
			
		</style>
	</head>
	<body>
		<div id="box">
			
			<ul class="list">
				<!--无缝效果需要改变结构  最前面加最后一个，最后面加最前面一个-->
				<li><img src="img/5.jpg"/></li>
				<li><img src="img/1.jpg"/></li>
				<li><img src="img/2.jpg"/></li>
				<li><img src="img/3.jpg"/></li>
				<li><img src="img/4.jpg"/></li>
				<li><img src="img/5.jpg"/></li>
				<li><img src="img/1.jpg"/></li>
			</ul>
			
			<span class="left">  <  </span>
			<span class="right">  >  </span>
			
			
			<ul class="iconList">
				<li class="current"></li>
				<li></li>
				<li></li>
				<li></li>
				<li></li>
			</ul>
		</div>
		
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				var spanNodes = document.querySelectorAll('#box span');
				var ulNode = document.querySelector('#box .list');
				
				
				var timeAll = 600;//点击一次移动一张图片的距离所需要的总时间
				var stepTime = 20;//每都一步所需要的的时间
				var timer = null;
				
				
				//移入
				box.onmouseenter= function(){
					spanNodes[0].style.opacity = 1;
					spanNodes[1].style.opacity = 1;
				};
				//移出
				box.onmouseleave = function(){
					spanNodes[0].style.opacity = 0;
					spanNodes[1].style.opacity = 0;
				};
				
				
				
				//点击右侧按钮图片动起来
				
				spanNodes[1].onclick = function(){
					move(true);
				}
				
				//点击左侧按钮
				spanNodes[0].onclick = function(){
					move(false);
				}
				
				
				function move(flag){
					if(flag){
						var disX = -600;
					}else{
						var disX = 600;
					}
					//可以求出目前ul所在的位置
					var startX = ulNode.offsetLeft;
					//我们就可以求出点击一次移动的最终位置
					var lastX = startX + disX;
					//把求出的最终位置设置给ul,这样点击就已经能轮播了，但是是瞬变轮播
					//如果要变成滑动就不能这样做，我们得让这个-600慢慢一步一步走；
//					ulNode.style.left = lastX + 'px';
//					用循环定时器模拟过度效果
					//求出每一步走的距离
					var stepDis = disX / (timeAll / stepTime);
					timer = setInterval(function(){
						var left = ulNode.offsetLeft + stepDis;
						//当慢慢移动到最后和瞬间移动到最后距离一样的时候，我们就清除定时器
						if(left === lastX){
							clearInterval(timer);
							//无缝的逻辑
							if(left === -3600){
								left = -600;
							}else if(left === 0){
								left = -3000;
							}
						}
						ulNode.style.left = left + 'px';
					},stepTime);
				}
				
			}
		</script>
	</body>
</html>
```

### 13. 左右按钮联动小圆点变色

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			ul,li{
				list-style: none;
			}
			
			img{
				display: block;
				/*vertical-align: middle;*/
			}
			
			a{
				text-decoration: none;
			}
			
			input{
				outline: none;
			}
			
			.clearFix:after{
				content: '';
				display: table;
				clear: both;
			}
			
			#box{
				position: relative;
				width: 600px;
				height: 300px;
				margin: 50px auto;
				overflow: hidden;
			}
			
			#box .list{
				position: absolute;
				left: -600px;
				top: 0;
				width: 4200px;
				height: 300px;
			}
			
			#box .list li{
				float: left;
				width: 600px;
				height: 300px;
			}
			
			#box .list li img{
				width: 600px;
				height: 300px;
			}
			
			
			#box span{
				position: absolute;
				top: 50%;
				transform: translateY(-50%);
				width: 50px;
				height: 100px;
				background-color: rgba(200,200,200,.7);
				font-size: 50px;
				text-align: center;
				line-height: 100px;
				color: white;
				opacity: 0;
				transition: opacity 2s;
			}
			#box .left{
				left: 0;
			}
			#box .right{
				right: 0;
			}
			
			#box .iconList{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				bottom: 10px;
				overflow: hidden;
			}
			
			#box .iconList li{
				float: left;
				width: 40px;
				height: 40px;
				margin-right: 10px;
				border-radius: 50%;
				background-color: gray;
			}
			
			#box .iconList li.current{
				background-color: red;
			}
			
			
		</style>
	</head>
	<body>
		<div id="box">
			
			<ul class="list">
				<!--无缝效果需要改变结构  最前面加最后一个，最后面加最前面一个-->
				<li><img src="img/9.jpg"/></li>
				<li><img src="img/17.jpg"/></li>
				<li><img src="img/2.jpg"/></li>
				<li><img src="img/3.jpg"/></li>
				<li><img src="img/7.jpg"/></li>
				<li><img src="img/9.jpg"/></li>
				<li><img src="img/17.jpg"/></li>
			</ul>
			
			<span class="left">  <  </span>
			<span class="right">  >  </span>
			
			
			<ul class="iconList">
				<li class="current"></li>
				<li></li>
				<li></li>
				<li></li>
				<li></li>
			</ul>
		</div>
		
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				var spanNodes = document.querySelectorAll('#box span');
				var ulNode = document.querySelector('#box .list');
				var iconItems = document.querySelectorAll('#box .iconList li');
				var timeAll = 600;//点击一次移动一张图片的距离所需要的总时间
				var stepTime = 20;//每都一步所需要的的时间
				var timer = null;
				
				
				//移入
				box.onmouseenter= function(){
					spanNodes[0].style.opacity = 1;
					spanNodes[1].style.opacity = 1;
				};
				//移出
				box.onmouseleave = function(){
					spanNodes[0].style.opacity = 0;
					spanNodes[1].style.opacity = 0;
				};
				
				
				
				//点击右侧按钮图片动起来
				
				spanNodes[1].onclick = function(){
					move(true);
				}
				
				//点击左侧按钮
				spanNodes[0].onclick = function(){
					move(false);
				}
				
				
				function move(flag){
					if(flag){
						var disX = -600;
					}else{
						var disX = 600;
					}
					//可以求出目前ul所在的位置
					var startX = ulNode.offsetLeft;
					//我们就可以求出点击一次移动的最终位置
					var lastX = startX + disX;
					//把求出的最终位置设置给ul,这样点击就已经能轮播了，但是是瞬变轮播
					//如果要变成滑动就不能这样做，我们得让这个-600慢慢一步一步走；
//					ulNode.style.left = lastX + 'px';
//					用循环定时器模拟过度效果
					//求出每一步走的距离
					var stepDis = disX / (timeAll / stepTime);
					timer = setInterval(function(){
						var left = ulNode.offsetLeft + stepDis;
						//当慢慢移动到最后和瞬间移动到最后距离一样的时候，我们就清除定时器
						if(left === lastX){
							clearInterval(timer);
							//无缝的逻辑
							if(left === -3600){
								left = -600;
							}else if(left === 0){
								left = -3000;
							}
						}
						ulNode.style.left = left + 'px';
					},stepTime);
					
					//小圆点变色
					//排它
					//先让所有的小圆点变灰
					for(var i = 0; i < iconItems.length; i++){
						iconItems[i].className = '';
					}
					
					//让对应的小圆点变红
					//要求对应的小圆点，其实就是要求出对应的小圆点的下标
					//想要求小圆点的下标，我们可以转而求要显示的图片的下标，
					//图片下标 - 1就是我们要的小圆点下标
					var index = lastX / -600 - 1;
					if(index > 4){
						index = 0;
					}else if(index < 0){
						index = 4;
					}
					
					iconItems[index].className = 'current';			
				}	
			}
		</script>
	</body>
</html>
```

### 14. 点击小圆点切换变色

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			ul,li{
				list-style: none;
			}
			
			img{
				display: block;
				/*vertical-align: middle;*/
			}
			
			a{
				text-decoration: none;
			}
			
			input{
				outline: none;
			}
			
			.clearFix:after{
				content: '';
				display: table;
				clear: both;
			}
			
			#box{
				position: relative;
				width: 600px;
				height: 300px;
				margin: 50px auto;
				overflow: hidden;
			}
			
			#box .list{
				position: absolute;
				left: -600px;
				top: 0;
				width: 4200px;
				height: 300px;
			}
			
			#box .list li{
				float: left;
				width: 600px;
				height: 300px;
			}
			
			#box .list li img{
				width: 600px;
				height: 300px;
			}
			
			
			#box span{
				position: absolute;
				top: 50%;
				transform: translateY(-50%);
				width: 50px;
				height: 100px;
				background-color: rgba(200,200,200,.7);
				font-size: 50px;
				text-align: center;
				line-height: 100px;
				color: white;
				opacity: 0;
				transition: opacity 2s;
			}
			#box .left{
				left: 0;
			}
			#box .right{
				right: 0;
			}
			
			#box .iconList{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				bottom: 10px;
				overflow: hidden;
			}
			
			#box .iconList li{
				float: left;
				width: 40px;
				height: 40px;
				margin-right: 10px;
				border-radius: 50%;
				background-color: gray;
			}
			
			#box .iconList li.current{
				background-color: red;
			}
			
			
		</style>
	</head>
	<body>
		<div id="box">
			
			<ul class="list">
				<!--无缝效果需要改变结构  最前面加最后一个，最后面加最前面一个-->
				<li><img src="img/9.jpg"/></li>
				<li><img src="img/17.jpg"/></li>
				<li><img src="img/2.jpg"/></li>
				<li><img src="img/3.jpg"/></li>
				<li><img src="img/7.jpg"/></li>
				<li><img src="img/9.jpg"/></li>
				<li><img src="img/17.jpg"/></li>
			</ul>
			
			<span class="left">  <  </span>
			<span class="right">  >  </span>
			
			
			<ul class="iconList">
				<li class="current"></li>
				<li></li>
				<li></li>
				<li></li>
				<li></li>
			</ul>
		</div>
		
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				var spanNodes = document.querySelectorAll('#box span');
				var ulNode = document.querySelector('#box .list');
				var iconItems = document.querySelectorAll('#box .iconList li');
				var timeAll = 600;//点击一次移动一张图片的距离所需要的总时间
				var stepTime = 20;//每都一步所需要的的时间
				var timer = null;
				
				
				//移入
				box.onmouseenter= function(){
					spanNodes[0].style.opacity = 1;
					spanNodes[1].style.opacity = 1;
				};
				//移出
				box.onmouseleave = function(){
					spanNodes[0].style.opacity = 0;
					spanNodes[1].style.opacity = 0;
				};
				
				
				
				//点击右侧按钮图片动起来
				
				spanNodes[1].onclick = function(){
					move(true);
				}
				
				//点击左侧按钮
				spanNodes[0].onclick = function(){
					move(false);
				}
				
				//点击小圆点移动
				for(var i = 0; i < iconItems.length; i++){
					iconItems[i].index = i;
					iconItems[i].onclick = function(){
						//点击小圆点后的逻辑
						//和小圆点变色求小圆点的下标  刚好相反
						//点击哪个小圆点，可以获取到点击的这个小圆点的下标
						//根据小圆点的下标可以求出要显示的图片的下标
						//就可以求出要显示的图片对应的最终位置
						//把最终位置传到move可以求出点击小圆点后的距离差
						//点击按钮和点击小圆点逻辑是一样的，只是距离差不同
						move((this.index + 1)* -600);
					}
				}

				function move(flag){
					if(typeof flag === "boolean"){
						//证明点击的是按钮
						if(flag){
							var disX = -600;
						}else{
							var disX = 600;
						}
					}else{
						//证明点击的是小圆点进来的flag不是布尔值
						var disX = flag - ulNode.offsetLeft;
					}
					
					//可以求出目前ul所在的位置
					var startX = ulNode.offsetLeft;
					//我们就可以求出点击一次移动的最终位置
					var lastX = startX + disX;
					//把求出的最终位置设置给ul,这样点击就已经能轮播了，但是是瞬变轮播
					//如果要变成滑动就不能这样做，我们得让这个-600慢慢一步一步走；
//					ulNode.style.left = lastX + 'px';
//					用循环定时器模拟过度效果
					//求出每一步走的距离
					var stepDis = disX / (timeAll / stepTime);
					timer = setInterval(function(){
						var left = ulNode.offsetLeft + stepDis;
						//当慢慢移动到最后和瞬间移动到最后距离一样的时候，我们就清除定时器
						if(left === lastX){
							clearInterval(timer);
							//无缝的逻辑
							if(left === -3600){
								left = -600;
							}else if(left === 0){
								left = -3000;
							}
						}
						ulNode.style.left = left + 'px';
					},stepTime);
					
					//小圆点变色
					//排它
					//先让所有的小圆点变灰
					for(var i = 0; i < iconItems.length; i++){
						iconItems[i].className = '';
					}
					
					//让对应的小圆点变红
					//要求对应的小圆点，其实就是要求出对应的小圆点的下标
					//想要求小圆点的下标，我们可以转而求要显示的图片的下标，
					//图片下标 - 1就是我们要的小圆点下标
					var index = lastX / -600 - 1;
					if(index > 4){
						index = 0;
					}else if(index < 0){
						index = 4;
					}
					
					iconItems[index].className = 'current';
				}
			}
		</script>
	</body>
</html>
```

### 15. 定时器叠加问题

发生情况：连续点击  定时器执行的时间的间隔很短

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			ul,li{
				list-style: none;
			}
			
			img{
				display: block;
				/*vertical-align: middle;*/
			}
			
			a{
				text-decoration: none;
			}
			
			input{
				outline: none;
			}
			
			.clearFix:after{
				content: '';
				display: table;
				clear: both;
			}
			
			#box{
				position: relative;
				width: 600px;
				height: 300px;
				margin: 50px auto;
				overflow: hidden;
			}
			
			#box .list{
				position: absolute;
				left: -600px;
				top: 0;
				width: 4200px;
				height: 300px;
			}
			
			#box .list li{
				float: left;
				width: 600px;
				height: 300px;
			}
			
			#box .list li img{
				width: 600px;
				height: 300px;
			}
			
			
			#box span{
				position: absolute;
				top: 50%;
				transform: translateY(-50%);
				width: 50px;
				height: 100px;
				background-color: rgba(200,200,200,.7);
				font-size: 50px;
				text-align: center;
				line-height: 100px;
				color: white;
				opacity: 0;
				transition: opacity 2s;
			}
			#box .left{
				left: 0;
			}
			#box .right{
				right: 0;
			}
			
			#box .iconList{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				bottom: 10px;
				overflow: hidden;
			}
			
			#box .iconList li{
				float: left;
				width: 40px;
				height: 40px;
				margin-right: 10px;
				border-radius: 50%;
				background-color: gray;
			}
			
			#box .iconList li.current{
				background-color: red;
			}
			
			
		</style>
	</head>
	<body>
		<div id="box">
			
			<ul class="list">
				<!--无缝效果需要改变结构  最前面加最后一个，最后面加最前面一个-->
				<li><img src="img/9.jpg"/></li>
				<li><img src="img/17.jpg"/></li>
				<li><img src="img/2.jpg"/></li>
				<li><img src="img/3.jpg"/></li>
				<li><img src="img/7.jpg"/></li>
				<li><img src="img/9.jpg"/></li>
				<li><img src="img/17.jpg"/></li>
			</ul>
			
			<span class="left">  <  </span>
			<span class="right">  >  </span>
			
			
			<ul class="iconList">
				<li class="current"></li>
				<li></li>
				<li></li>
				<li></li>
				<li></li>
			</ul>
		</div>
		
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				var spanNodes = document.querySelectorAll('#box span');
				var ulNode = document.querySelector('#box .list');
				var iconItems = document.querySelectorAll('#box .iconList li');
				var timeAll = 600;//点击一次移动一张图片的距离所需要的总时间
				var stepTime = 20;//每都一步所需要的的时间
				var timer = null;
				var isMove = false;
				
				//移入
				box.onmouseenter= function(){
					spanNodes[0].style.opacity = 1;
					spanNodes[1].style.opacity = 1;
				};
				//移出
				box.onmouseleave = function(){
					spanNodes[0].style.opacity = 0;
					spanNodes[1].style.opacity = 0;
				};
				//点击右侧按钮图片动起来
				
				spanNodes[1].onclick = function(){
					move(true);
				}
				//点击左侧按钮
				spanNodes[0].onclick = function(){
					move(false);
				}
				
				//点击小圆点移动
				for(var i = 0; i < iconItems.length; i++){
					iconItems[i].index = i;
					iconItems[i].onclick = function(){
						move((this.index + 1)* -600);
					}
				}
				
				function move(flag){
					//第二次开始的时候去判断开关状态；
					if(isMove){
						return;
					}
					//第一次点击的时候
					isMove = true;
					
					if(typeof flag === "boolean"){
						//证明点击的是按钮
						if(flag){
							var disX = -600;
						}else{
							var disX = 600;
						}
					}else{
						//证明点击的是小圆点进来的flag不是布尔值
						var disX = flag - ulNode.offsetLeft;
					}
					
					//可以求出目前ul所在的位置
					var startX = ulNode.offsetLeft;
					//我们就可以求出点击一次移动的最终位置
					var lastX = startX + disX;
					var stepDis = disX / (timeAll / stepTime);
					timer = setInterval(function(){
						var left = ulNode.offsetLeft + stepDis;
						//当慢慢移动到最后和瞬间移动到最后距离一样的时候，我们就清除定时器
						if(left === lastX){
							clearInterval(timer);
							//无缝的逻辑
							if(left === -3600){
								left = -600;
							}else if(left === 0){
								left = -3000;
							}
							//在特定的条件下，让isMove再次变为false,为了后期也能动，否则后期点击就不动了
							isMove = false;
							
						}
						ulNode.style.left = left + 'px';
					},stepTime);
					
					//小圆点变色
					//排它
					//先让所有的小圆点变灰
					for(var i = 0; i < iconItems.length; i++){
						iconItems[i].className = '';
					}
					
					var index = lastX / -600 - 1;
					if(index > 4){
						index = 0;
					}else if(index < 0){
						index = 4;
					}
					
					iconItems[index].className = 'current';
				}
			}
		</script>
	</body>
</html>
```

### 16. 自动轮播

```html
<!DOCTYPE html>
<html>
	<head>
		<meta charset="UTF-8">
		<title></title>
		<style>
			*{
				margin: 0;
				padding: 0;
			}
			ul,li{
				list-style: none;
			}
			
			img{
				display: block;
				/*vertical-align: middle;*/
			}
			
			a{
				text-decoration: none;
			}
			
			input{
				outline: none;
			}
			
			.clearFix:after{
				content: '';
				display: table;
				clear: both;
			}
			
			#box{
				position: relative;
				width: 600px;
				height: 300px;
				margin: 50px auto;
				overflow: hidden;
			}
			
			#box .list{
				position: absolute;
				left: -600px;
				top: 0;
				width: 4200px;
				height: 300px;
			}
			
			#box .list li{
				float: left;
				width: 600px;
				height: 300px;
			}
			
			#box .list li img{
				width: 600px;
				height: 300px;
			}
			
			
			#box span{
				position: absolute;
				top: 50%;
				transform: translateY(-50%);
				width: 50px;
				height: 100px;
				background-color: rgba(200,200,200,.7);
				font-size: 50px;
				text-align: center;
				line-height: 100px;
				color: white;
				opacity: 0;
				transition: opacity 2s;
			}
			#box .left{
				left: 0;
			}
			#box .right{
				right: 0;
			}
			
			#box .iconList{
				position: absolute;
				left: 50%;
				transform: translateX(-50%);
				bottom: 10px;
				overflow: hidden;
			}
			
			#box .iconList li{
				float: left;
				width: 40px;
				height: 40px;
				margin-right: 10px;
				border-radius: 50%;
				background-color: gray;
			}
			
			#box .iconList li.current{
				background-color: red;
			}
			
			
		</style>
	</head>
	<body>
		<div id="box">
			
			<ul class="list">
				<!--无缝效果需要改变结构  最前面加最后一个，最后面加最前面一个-->
				<li><img src="img/9.jpg"/></li>
				<li><img src="img/17.jpg"/></li>
				<li><img src="img/2.jpg"/></li>
				<li><img src="img/3.jpg"/></li>
				<li><img src="img/7.jpg"/></li>
				<li><img src="img/9.jpg"/></li>
				<li><img src="img/17.jpg"/></li>
			</ul>
			
			<span class="left">  <  </span>
			<span class="right">  >  </span>
			
			
			<ul class="iconList">
				<li class="current"></li>
				<li></li>
				<li></li>
				<li></li>
				<li></li>
			</ul>
		</div>
		
		<script type="text/javascript">
			window.onload = function(){
				var box = document.getElementById('box');
				var spanNodes = document.querySelectorAll('#box span');
				var ulNode = document.querySelector('#box .list');
				var iconItems = document.querySelectorAll('#box .iconList li');
				var timeAll = 600;//点击一次移动一张图片的距离所需要的总时间
				var stepTime = 20;//每都一步所需要的的时间
				var timer = null;
				var isMove = false;
				var autoTimer = null;
				
				//移入
				box.onmouseenter= function(){
					spanNodes[0].style.opacity = 1;
					spanNodes[1].style.opacity = 1;
					clearInterval(autoTimer);
				};
				//移出
				box.onmouseleave = function(){
					spanNodes[0].style.opacity = 0;
					spanNodes[1].style.opacity = 0;
					autoRun();
				};
				
				
				
				//点击右侧按钮图片动起来
				
				spanNodes[1].onclick = function(){
					move(true);
				}
				
				//点击左侧按钮
				spanNodes[0].onclick = function(){
					move(false);
				}
				
				//点击小圆点移动
				for(var i = 0; i < iconItems.length; i++){
					iconItems[i].index = i;
					iconItems[i].onclick = function(){
						//点击小圆点后的逻辑
						//和小圆点变色求小圆点的下标  刚好相反
						//点击哪个小圆点，可以获取到点击的这个小圆点的下标
						//根据小圆点的下标可以求出要显示的图片的下标
						//就可以求出要显示的图片对应的最终位置
						//把最终位置传到move可以求出点击小圆点后的距离差
						//点击按钮和点击小圆点逻辑是一样的，只是距离差不同
						move((this.index + 1)* -600);
					}
				}
				
				//自动轮播
				autoRun();
				function autoRun(){
					autoTimer = setInterval(function(){
						move(true);
					},2000);
				}
				function move(flag){
					
					//第二次开始的时候去判断开关状态；
					if(isMove){
						return;
					}
					
					//第一次点击的时候
					isMove = true;
					
					if(typeof flag === "boolean"){
						//证明点击的是按钮
						if(flag){
							var disX = -600;
						}else{
							var disX = 600;
						}
					}else{
						//证明点击的是小圆点进来的flag不是布尔值
						var disX = flag - ulNode.offsetLeft;
					}
					
					//可以求出目前ul所在的位置
					var startX = ulNode.offsetLeft;
					//我们就可以求出点击一次移动的最终位置
					var lastX = startX + disX;
					//把求出的最终位置设置给ul,这样点击就已经能轮播了，但是是瞬变轮播
					//如果要变成滑动就不能这样做，我们得让这个-600慢慢一步一步走；
//					ulNode.style.left = lastX + 'px';
//					用循环定时器模拟过度效果
					//求出每一步走的距离
					var stepDis = disX / (timeAll / stepTime);
					timer = setInterval(function(){
						var left = ulNode.offsetLeft + stepDis;
						//当慢慢移动到最后和瞬间移动到最后距离一样的时候，我们就清除定时器
						if(left === lastX){
							clearInterval(timer);
							//无缝的逻辑
							if(left === -3600){
								left = -600;
							}else if(left === 0){
								left = -3000;
							}
							isMove = false;
							
						}
						ulNode.style.left = left + 'px';
					},stepTime);
					
					//小圆点变色
					//排它
					//先让所有的小圆点变灰
					for(var i = 0; i < iconItems.length; i++){
						iconItems[i].className = '';
					}
					var index = lastX / -600 - 1;
					if(index > 4){
						index = 0;
					}else if(index < 0){
						index = 4;
					}
					
					iconItems[index].className = 'current';
				}
				
			}
		</script>
	</body>
</html>
```

