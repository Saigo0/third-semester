
import io.restassured.RestAssured;
import io.restassured.http.ContentType;

import org.hamcrest.Matchers;
import org.junit.Test;
import org.junit.jupiter.api.BeforeAll;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;

import static io.restassured.RestAssured.given;


import static io.restassured.path.json.JsonPath.given;
import static org.hamcrest.CoreMatchers.*;
import static org.hamcrest.Matchers.lessThan;

public class testeAPI {

    @BeforeAll
    public static void setup() {
        RestAssured.baseURI = "https://viacep.com.br";
    }
    @Test
    public void deveRetornarDadosParaCepSemHifen() {
        given().pathParam("cep", "01001000")
                .when().get("/ws/{cep}/json/")
                .then()
                .statusCode(200)
                .body("cep", equalTo("01001-000"))
                .log().all();
    }

    @Test
    public void deveRetornarDadosParaCepComHifen() {
        given().pathParam("cep", "01001-000")
                .when().get("/ws/{cep}/json/")
                .then()
                .statusCode(200)
                .body("cep", equalTo("01001-000"))
                .log().all();
    }

    @Test
    public void deveRetornarEmTempoAceitavel() {
        given().pathParam("cep", "01001000")
                .when().get("/ws/{cep}/json/")
                .then().time(lessThan(1000L)); // Tempo em milissegundos (2 segundos, L de Long)
    }

    @Test
    public void testVerificaInfoDeUsuarios2() {

        given().
                queryParam("page", "2").
                when().
                get("http://reqres.in/api/users").
                then().log().all().statusCode(200)
                //Para verificar o índice apenas do primeiro em relação aos outros (usa o [0]).
                .body("data.email[0]", Matchers.is("michael.lawson@reqres.in"))
                .body("data.first_name[0]", Matchers.is("Michael"))
                .body("data.last_name[0]", Matchers.is("Lawson"))
                .body("data.avatar[0]", Matchers.is("https://reqres.in/img/faces/7-image.jpg"));



    }

    @Test
    public void testUmUsuarioNotFound() {

        given().
                pathParam("id", 23).
                when().
                get("https://reqres.in/api/users/{id}").
                then().log().all()
                .statusCode(404).
                //há informação no corpo, porém é um corpo vazio (anEmptyMap)
                        body("$", Matchers.anEmptyMap());
    }

    @Test
    public void deveRetornar200ComCepValido() {

        given(). //é como o Arrange, onde a gente prepara tudo
                baseUri("https://viacep.com.br"). //URL da API
                when(). //é como o Act, quando executamos a requisição
                get("/ws/89140000/json/"). // CEP
                then(). //é como o Assert, onde validamos se a resposta veio como esperado
                statusCode(200);
    }

    @Test
    public void deveValidarRespostaParaCepValido() {
        RestAssured.baseURI = "https://viacep.com.br"; //URL da API

        given(). //é como o Arrange, onde a gente prepara tudo
                basePath("/ws/89140000/json/"). //Caminho
                when(). //é como o Act, quando executamos a requisição
                get().
                then(). //é como o Assert, onde validamos se a resposta veio como esperado
                statusCode(200).
                body("localidade", equalTo("Ibirama")).
                body("uf", equalTo("SC"))
                .log().all();
    }

    @Test
    public void testeCepInvalido() {
        given()
                .baseUri("https://viacep.com.br")
                .when()
                .get("//ws/891400000/json/")
                .then()
                .statusCode(400).log().all();
    }


    @Test
    public void testeUpdateSingleUser(){

        //Arrange
        Map<String, Object> jsonAsMap = new HashMap<>();
        jsonAsMap.put("name", "morpheus");
        jsonAsMap.put("job", "zion resident");

        //Act
        given().log().all().
                contentType(ContentType.JSON).
                body(jsonAsMap).
        when().
                put("https://reqres.in/api/users/2").

        //Assert
        then().
                log().all().statusCode(200).
                body("name", equalTo(jsonAsMap.get("name"))).
                body("job", equalTo(jsonAsMap.get("job"))).
                body("updatedAt", containsString(LocalDate.now().toString()));
    }
}
