// JavaScript Document
$(document).ready(function(){

	$("a[href = '#']").click(function(e){
		e.preventDefault();
		return false;
	});

	var isMobile = false; //initiate as false
	// device detection
	if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|playbook|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(navigator.userAgent) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(navigator.userAgent.substr(0,4))) { 
		isMobile = true;
	}

	// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@


	



	function room_change(_wrap){
		let $wrap = _wrap;
		let $btns = $($wrap +" .page > button");
		let $rooms_wraps = $($wrap +" .rooms_wrap");
		let cnt = 0;

		(function(){
			$rooms_wraps.eq(cnt).fadeIn(0);
		})();

		$btns.click(function(){
			if($(this).index() == cnt) return false;

			cnt = $(this).index();

			$rooms_wraps.fadeOut(300);
			//$rooms_wraps.eq($(this).index()).css("background", "").css("background-size", "");
			$rooms_wraps.eq($(this).index()).fadeIn(500);
		})
	}

	room_change(".room");










	function rolling_Slide(_targetWrap, _view_ea_D, _view_ea_T, _view_ea_M){ //클로저로 사용하려면 전제 조건은 바디 구조가 같아야 한다
	
		let $wrap = _targetWrap;
		let $view_mask = document.querySelector($wrap + " div.view_mask");
		let $inner_ul = document.querySelector($wrap + " div.view_mask > ul");// 쿼리 셀렉터로 잡을 때 하위 선택 구분 확실하게 해주기 ex) div. 앞에 띄어쓰기
		let $inner_ul_li = $inner_ul.children; // 통상적으로 ul아래에는 li. 엘리먼트만 가져오기 때문에 childnode가 아니라 children
		let view_ea = (function(){
			var result;
			if(!isMobile) result = _view_ea_D;
			else {
				if(screen.width >= 768) result = _view_ea_T;
				else if(screen.width < 768) result = _view_ea_M;
			}
			return result;
		})(); // 보여지는 개수
		let li_width = $view_mask.offsetWidth / view_ea; //리스트의 넓이 중요! 무브먼트 할 수 있는 거리이기 때문.
		//li가 200이고 view_mask 400일 때, view_ea를 2로 했다면 /2라서 li는 그대로 200일 거라는 것.
		let move_cnt = 1; //움직일  갯수
		let click_Event = true; //무브먼트 중 움직인다면 리턴시키기 위한 것
		let si_01 = null;
		let cnt = 0; //페이지 네이션 용
		let _li_sort = [];
		
		//클로저 변수에 함수를 할당하여 사용
		//클로저 사용에 따른 별도의 클래스 필요
		
	/****************** 초기값 **********************/

		(function init(){
			for(var i = 0; i < $inner_ul_li.length; i++){
				$inner_ul_li[i].style.width = li_width + "px";
			}
			$inner_ul.style.width = (li_width * $inner_ul_li.length) + "px";
			$inner_ul.style.left = "0px";
			$inner_ul.style.transition = "left 0.3s";
			$inner_ul.style.position = "relative";
			
			$inner_ul.insertBefore($inner_ul_li[$inner_ul_li.length - 1], $inner_ul.firstChild); //마지막 리스트를 리스트의 맨 앞으로
			$inner_ul.style.marginLeft = -(li_width * move_cnt) + "px";
		})();

	/*************************************************/

		
	/*************** 슬라이드 함수 ***********************/

		function move_ul(_direction){
			if(click_Event){
				click_Event = false; //클릭 이벤트를 처음엔 false로 지정
				stop_si(); //인터벌 제거
				$inner_ul.style.left = _direction == "prev" ? li_width * move_cnt +"px" : -li_width * move_cnt + "px";
				$inner_ul.style.transition = "left 0.3s";
				setTimeout(function(){
					if(_direction == "prev"){
						$inner_ul.insertBefore($inner_ul_li[$inner_ul_li.length - 1], $inner_ul.firstChild); //마지막 리스트를 리스트의 맨 앞으로
					}
					else{
						$inner_ul.insertBefore($inner_ul_li[0], $inner_ul.lastChild);
					}
					$inner_ul.style.left = "0px";
					$inner_ul.style.transition = "none";
					click_Event = true; // 동작 후 다시 true
					start_si(); //인터벌 다시 재생
				}, 300);
			}
			else {
				return false; //클릭 이벤트가 진행 중일 땐 리턴
			}

		}

	/********************************************************/

	/************* 인터벌 함수 *****************************/

		function start_si(){
			if(si_01 != 0){ //인터벌이 있건 없건 클리어 인터벌
				clearInterval(si_01);
			}
			si_01 = setInterval(function(){move_ul("next")}, 3000); //패러매터 값이 있으면 펑션
		}

		function stop_si(){
			if(si_01 != 0){ //인터벌이 있건 없건 클리어 인터벌
				clearInterval(si_01);
			}
			si_01 = null;
		}

		start_si();

	}

	rolling_Slide(".facilities", 3, 1.5, 1);


	function rolling_Slide2(_targetWrap){ //클로저로 사용하려면 전제 조건은 바디 구조가 같아야 한다
	
		let $wrap = _targetWrap;
		let $view_mask = document.querySelector($wrap + " div.view_mask");
		let $inner_ul = document.querySelector($wrap + " div.view_mask > ul");// 쿼리 셀렉터로 잡을 때 하위 선택 구분 확실하게 해주기 ex) div. 앞에 띄어쓰기
		let $inner_ul_li = $inner_ul.children; // 통상적으로 ul아래에는 li. 엘리먼트만 가져오기 때문에 childnode가 아니라 children
		let $btn_prev = document.querySelector($wrap + " button.prev");
		let $btn_next = document.querySelector($wrap + " button.next");
		let view_ea = 1; // 보여지는 개수
		let li_width = $view_mask.offsetWidth / view_ea; //리스트의 넓이 중요! 무브먼트 할 수 있는 거리이기 때문.
		//li가 200이고 view_mask 400일 때, view_ea를 2로 했다면 /2라서 li는 그대로 200일 거라는 것.
		let move_cnt = 1; //움직일  갯수
		let click_Event = true; //무브먼트 중 움직인다면 리턴시키기 위한 것
		let si_01 = null;
		let cnt = 0; //페이지 네이션 용
		let _li_sort = [];
		
		//클로저 변수에 함수를 할당하여 사용
		//클로저 사용에 따른 별도의 클래스 필요
		
	/****************** 초기값 **********************/

		(function init(){
			for(var i = 0; i < $inner_ul_li.length; i++){
				$inner_ul_li[i].style.width = li_width + "px";
			}
			$inner_ul.style.width = (li_width * $inner_ul_li.length) + "px";
			$inner_ul.style.left = "0px";
			$inner_ul.style.transition = "left 0.3s";
			$inner_ul.style.position = "relative";
			
			$inner_ul.insertBefore($inner_ul_li[$inner_ul_li.length - 1], $inner_ul.firstChild); //마지막 리스트를 리스트의 맨 앞으로
			$inner_ul.style.marginLeft = -(li_width * move_cnt) + "px";
		})();

	/*************************************************/
		
		if($btn_prev){
			$btn_prev.addEventListener("click", function(){
				move_ul("prev");
			});
		}

		if($btn_next){
			$btn_next.addEventListener("click", function(){
				move_ul("next");
			});
		}
		
	/*************** 슬라이드 함수 ***********************/

		function move_ul(_direction){
			if(click_Event){
				click_Event = false; //클릭 이벤트를 처음엔 false로 지정
				stop_si(); //인터벌 제거
				$inner_ul.style.left = _direction == "prev" ? li_width * move_cnt +"px" : -li_width * move_cnt + "px";
				$inner_ul.style.transition = "left 0.3s";
				setTimeout(function(){
					if(_direction == "prev"){
						$inner_ul.insertBefore($inner_ul_li[$inner_ul_li.length - 1], $inner_ul.firstChild); //마지막 리스트를 리스트의 맨 앞으로
					}
					else{
						$inner_ul.insertBefore($inner_ul_li[0], $inner_ul.lastChild);
					}
					$inner_ul.style.left = "0px";
					$inner_ul.style.transition = "none";
					click_Event = true; // 동작 후 다시 true
					start_si(); //인터벌 다시 재생
				}, 300);
			}
			else {
				return false; //클릭 이벤트가 진행 중일 땐 리턴
			}

		}

	/********************************************************/

	/************* 인터벌 함수 *****************************/

		function start_si(){
			if(si_01 != 0){ //인터벌이 있건 없건 클리어 인터벌
				clearInterval(si_01);
			}
			si_01 = setInterval(function(){move_ul("next")}, 3000); //패러매터 값이 있으면 펑션
		}

		function stop_si(){
			if(si_01 != 0){ //인터벌이 있건 없건 클리어 인터벌
				clearInterval(si_01);
			}
			si_01 = null;
		}

		start_si();

	}

	rolling_Slide2(".dining");

	



	// 데스크탑
	if(!isMobile){
		
		

	}

	else {

		// Tablet
		if(screen.width >= 768){


		}

		// Mobile
		else {

			

		}
		
	}

	
	

});
